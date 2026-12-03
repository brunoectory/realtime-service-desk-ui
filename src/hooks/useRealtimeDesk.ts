import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import {
  DEMO_AUTO_REPLIES,
  DEMO_TENANTS,
  INITIAL_MESSAGES,
  INITIAL_ROOMS,
} from '../data/demo-seed';
import {
  ConnectionMode,
  ConnectionStatus,
  Message,
  MessageChannel,
  ServiceRoom,
} from '../types/messaging';

const HUB_URL = import.meta.env.VITE_HUB_URL ?? 'http://localhost:3000';
const DEFAULT_TENANT = import.meta.env.VITE_DEFAULT_TENANT ?? DEMO_TENANTS[0].id;
const AGENT_ID = 'agent-bruno';
const AGENT_NAME = 'Bruno Ectory';

function roomStorageKey(tenantId: string, roomId: string): string {
  return `${tenantId}:${roomId}`;
}

export function useRealtimeDesk() {
  const [mode, setMode] = useState<ConnectionMode>('demo');
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>('connected');
  const [tenantId, setTenantId] = useState<string>(DEFAULT_TENANT);
  const [rooms, setRooms] = useState<ServiceRoom[]>(INITIAL_ROOMS);
  const [channelFilter, setChannelFilter] = useState<MessageChannel | 'all'>('all');
  const [messagesByRoom, setMessagesByRoom] =
    useState<Record<string, Message[]>>(INITIAL_MESSAGES);
  const [typingUser, setTypingUser] = useState<string | null>(null);

  const tenantRooms = useMemo(
    () =>
      rooms.filter(
        (room) =>
          room.tenantId === tenantId &&
          (channelFilter === 'all' || room.channel === channelFilter),
      ),
    [rooms, tenantId, channelFilter],
  );

  const [activeRoomId, setActiveRoomId] = useState<string>(INITIAL_ROOMS[0].id);

  // Ensure active room always belongs to current tenant
  useEffect(() => {
    const stillValid = tenantRooms.some((room) => room.id === activeRoomId);
    if (!stillValid && tenantRooms.length > 0) {
      setActiveRoomId(tenantRooms[0].id);
    }
  }, [tenantRooms, activeRoomId]);

  const activeRoom = useMemo(
    () => rooms.find((r) => r.id === activeRoomId && r.tenantId === tenantId) ?? null,
    [rooms, activeRoomId, tenantId],
  );

  const activeMessages = useMemo(() => {
    if (!activeRoom) return [];
    return messagesByRoom[roomStorageKey(tenantId, activeRoom.id)] ?? [];
  }, [messagesByRoom, tenantId, activeRoom]);

  const socketRef = useRef<Socket | null>(null);
  const replyIndexRef = useRef(0);

  // Manage live Socket.IO connection when mode === 'live'
  useEffect(() => {
    if (mode === 'demo') {
      socketRef.current?.disconnect();
      socketRef.current = null;
      setConnectionStatus('connected');
      return;
    }

    setConnectionStatus('connecting');
    const socket = io(HUB_URL, {
      transports: ['websocket'],
      reconnectionAttempts: 3,
      timeout: 4000,
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      setConnectionStatus('connected');
    });

    socket.on('disconnect', () => {
      setConnectionStatus('disconnected');
    });

    socket.on('connect_error', () => {
      setConnectionStatus('disconnected');
    });

    socket.on('message:received', (incoming: Message) => {
      const key = roomStorageKey(incoming.tenantId, incoming.roomId);
      setMessagesByRoom((prev) => {
        const current = prev[key] ?? [];
        if (current.some((m) => m.id === incoming.id)) return prev;
        return { ...prev, [key]: [...current, incoming] };
      });
    });

    socket.on(
      'typing:updated',
      (payload: { tenantId: string; roomId: string; senderId: string; isTyping: boolean }) => {
        if (payload.tenantId === tenantId && payload.roomId === activeRoomId) {
          setTypingUser(payload.isTyping ? payload.senderId : null);
        }
      },
    );

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [mode, tenantId, activeRoomId]);

  // Join room whenever active room changes in live mode
  useEffect(() => {
    if (mode !== 'live' || !socketRef.current || !activeRoom) return;

    socketRef.current.emit(
      'room:join',
      { tenantId, roomId: activeRoom.id },
      (ack?: { ok: boolean; history?: Message[] }) => {
        if (ack?.ok && Array.isArray(ack.history) && ack.history.length > 0) {
          const key = roomStorageKey(tenantId, activeRoom.id);
          setMessagesByRoom((prev) => ({ ...prev, [key]: ack.history! }));
        }
      },
    );
  }, [mode, tenantId, activeRoom]);

  const selectRoom = useCallback((roomId: string) => {
    setActiveRoomId(roomId);
    setTypingUser(null);
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId ? { ...room, unreadCount: 0 } : room,
      ),
    );
  }, []);

  const sendMessage = useCallback(
    (rawContent: string) => {
      const content = rawContent.trim();
      if (!content || !activeRoom) return;

      const key = roomStorageKey(tenantId, activeRoom.id);

      if (mode === 'live' && socketRef.current?.connected) {
        socketRef.current.emit('message:send', {
          tenantId,
          roomId: activeRoom.id,
          senderId: AGENT_ID,
          senderName: AGENT_NAME,
          channel: activeRoom.channel,
          content,
        });
        return;
      }

      const outgoing: Message = {
        id: `local-${Date.now()}`,
        tenantId,
        roomId: activeRoom.id,
        senderId: AGENT_ID,
        senderName: AGENT_NAME,
        channel: activeRoom.channel,
        content,
        createdAt: new Date().toISOString(),
      };

      setMessagesByRoom((prev) => ({
        ...prev,
        [key]: [...(prev[key] ?? []), outgoing],
      }));

      // Simulate real-time customer response in Demo mode
      if (activeRoom.channel !== 'internal') {
        const customerName = activeRoom.customerName;
        setTypingUser(customerName);

        window.setTimeout(() => {
          const replyText =
            DEMO_AUTO_REPLIES[replyIndexRef.current % DEMO_AUTO_REPLIES.length];
          replyIndexRef.current += 1;

          const reply: Message = {
            id: `reply-${Date.now()}`,
            tenantId,
            roomId: activeRoom.id,
            senderId: `customer-${activeRoom.id}`,
            senderName: customerName,
            channel: activeRoom.channel,
            content: replyText,
            createdAt: new Date().toISOString(),
          };

          setMessagesByRoom((prev) => ({
            ...prev,
            [key]: [...(prev[key] ?? []), reply],
          }));
          setTypingUser(null);
        }, 900);
      }
    },
    [activeRoom, tenantId, mode],
  );

  const metrics = useMemo(() => {
    const currentTenantRooms = rooms.filter((r) => r.tenantId === tenantId);
    const totalMessages = currentTenantRooms.reduce((acc, r) => {
      const list = messagesByRoom[roomStorageKey(tenantId, r.id)] ?? [];
      return acc + list.length;
    }, 0);
    const avgSla =
      currentTenantRooms.length > 0
        ? Math.round(
            currentTenantRooms.reduce((acc, r) => acc + r.slaMinutes, 0) /
              currentTenantRooms.length,
          )
        : 0;

    return {
      activeRooms: currentTenantRooms.length,
      totalMessages,
      avgSlaMinutes: avgSla,
    };
  }, [rooms, tenantId, messagesByRoom]);

  return {
    agentId: AGENT_ID,
    agentName: AGENT_NAME,
    hubUrl: HUB_URL,
    tenants: DEMO_TENANTS,
    tenantId,
    setTenantId,
    mode,
    setMode,
    connectionStatus,
    channelFilter,
    setChannelFilter,
    rooms: tenantRooms,
    activeRoom,
    selectRoom,
    messages: activeMessages,
    sendMessage,
    typingUser,
    metrics,
  };
}
