import { ChatPanel } from './components/ChatPanel';
import { RoomSidebar } from './components/RoomSidebar';
import { TopBar } from './components/TopBar';
import { useRealtimeDesk } from './hooks/useRealtimeDesk';

export function App() {
  const desk = useRealtimeDesk();

  return (
    <div className="flex h-screen flex-col bg-slate-950 text-slate-100">
      <TopBar
        tenants={desk.tenants}
        tenantId={desk.tenantId}
        onChangeTenant={desk.setTenantId}
        mode={desk.mode}
        onChangeMode={desk.setMode}
        connectionStatus={desk.connectionStatus}
        metrics={desk.metrics}
      />

      <main className="flex min-h-0 flex-1 flex-col md:flex-row">
        <RoomSidebar
          rooms={desk.rooms}
          activeRoomId={desk.activeRoom?.id ?? null}
          onSelectRoom={desk.selectRoom}
          channelFilter={desk.channelFilter}
          onChangeChannelFilter={desk.setChannelFilter}
        />

        <ChatPanel
          room={desk.activeRoom}
          messages={desk.messages}
          currentAgentId={desk.agentId}
          typingUser={desk.typingUser}
          onSendMessage={desk.sendMessage}
        />
      </main>
    </div>
  );
}
