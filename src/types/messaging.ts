export type MessageChannel = 'webchat' | 'whatsapp' | 'internal' | 'api';

export interface Message {
  id: string;
  tenantId: string;
  roomId: string;
  senderId: string;
  senderName: string;
  channel: MessageChannel;
  content: string;
  createdAt: string;
}

export interface ServiceRoom {
  id: string;
  tenantId: string;
  customerName: string;
  channel: MessageChannel;
  status: 'open' | 'waiting' | 'resolved';
  slaMinutes: number;
  unreadCount: number;
}

export interface TenantOption {
  id: string;
  label: string;
}

export type ConnectionMode = 'demo' | 'live';
export type ConnectionStatus = 'connected' | 'connecting' | 'disconnected';
