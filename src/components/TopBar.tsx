import { Activity, Building2, Clock, MessageSquare, Radio } from 'lucide-react';
import {
  ConnectionMode,
  ConnectionStatus,
  TenantOption,
} from '../types/messaging';

interface TopBarProps {
  tenants: TenantOption[];
  tenantId: string;
  onChangeTenant: (tenantId: string) => void;
  mode: ConnectionMode;
  onChangeMode: (mode: ConnectionMode) => void;
  connectionStatus: ConnectionStatus;
  metrics: {
    activeRooms: number;
    totalMessages: number;
    avgSlaMinutes: number;
  };
}

export function TopBar({
  tenants,
  tenantId,
  onChangeTenant,
  mode,
  onChangeMode,
  connectionStatus,
  metrics,
}: TopBarProps) {
  const statusColor =
    connectionStatus === 'connected'
      ? 'bg-emerald-400'
      : connectionStatus === 'connecting'
        ? 'bg-amber-400'
        : 'bg-rose-500';

  return (
    <header className="border-b border-slate-800 bg-slate-900/90 px-4 py-3 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400 ring-1 ring-sky-500/30">
            <Radio className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-white sm:text-base">
              Realtime Service Desk
            </h1>
            <p className="text-xs text-slate-400">
              Omnichannel Hub • Socket.IO + Redis Pub/Sub
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs">
            <Activity className="h-3.5 w-3.5 text-sky-400" />
            <span className="text-slate-400">Salas:</span>
            <span className="font-semibold text-white">{metrics.activeRooms}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs">
            <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-slate-400">Mensagens:</span>
            <span className="font-semibold text-white">{metrics.totalMessages}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs">
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-slate-400">SLA médio:</span>
            <span className="font-semibold text-white">{metrics.avgSlaMinutes}m</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs">
            <Building2 className="h-3.5 w-3.5 text-slate-400" />
            <span className="sr-only">Tenant</span>
            <select
              aria-label="Selecionar tenant"
              value={tenantId}
              onChange={(e) => onChangeTenant(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-100 focus:outline-none"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id} className="bg-slate-900">
                  {t.label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-center rounded-lg border border-slate-800 bg-slate-950 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => onChangeMode('demo')}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                mode === 'demo'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Demo
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('live')}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                mode === 'live'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Live Hub
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <span className={`h-2 w-2 rounded-full ${statusColor}`} />
            <span className="capitalize">{connectionStatus}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
