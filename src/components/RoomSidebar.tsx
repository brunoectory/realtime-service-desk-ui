import { Filter, Inbox } from 'lucide-react';
import { MessageChannel, ServiceRoom } from '../types/messaging';
import { ChannelBadge } from './ChannelBadge';

interface RoomSidebarProps {
  rooms: ServiceRoom[];
  activeRoomId: string | null;
  onSelectRoom: (roomId: string) => void;
  channelFilter: MessageChannel | 'all';
  onChangeChannelFilter: (filter: MessageChannel | 'all') => void;
}

const FILTERS: Array<{ value: MessageChannel | 'all'; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'webchat', label: 'WebChat' },
  { value: 'internal', label: 'Interno' },
];

export function RoomSidebar({
  rooms,
  activeRoomId,
  onSelectRoom,
  channelFilter,
  onChangeChannelFilter,
}: RoomSidebarProps) {
  return (
    <aside className="flex w-full flex-col border-b border-slate-800 bg-slate-900/50 md:w-80 md:border-b-0 md:border-r">
      <div className="border-b border-slate-800 p-3">
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-400">
          <span className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5" />
            Filtrar por canal
          </span>
          <span>{rooms.length} fila(s)</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onChangeChannelFilter(item.value)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                channelFilter === item.value
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 divide-y divide-slate-800/70 overflow-y-auto">
        {rooms.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 p-8 text-center text-xs text-slate-400">
            <Inbox className="h-6 w-6 text-slate-600" />
            <p>Nenhuma sala encontrada para este filtro.</p>
          </div>
        ) : (
          rooms.map((room) => {
            const isSelected = room.id === activeRoomId;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => onSelectRoom(room.id)}
                className={`flex w-full flex-col gap-1.5 px-4 py-3 text-left transition ${
                  isSelected
                    ? 'bg-sky-500/10 ring-1 ring-inset ring-sky-500/30'
                    : 'hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold text-white">
                    {room.customerName}
                  </span>
                  {room.unreadCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-500 px-1.5 text-[11px] font-bold text-slate-950">
                      {room.unreadCount}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <ChannelBadge channel={room.channel} />
                  <span className="text-[11px] text-slate-400">
                    #{room.id} • SLA {room.slaMinutes}m
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
