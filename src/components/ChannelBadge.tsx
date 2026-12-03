import { MessageChannel } from '../types/messaging';

const CHANNEL_STYLES: Record<
  MessageChannel,
  { label: string; className: string }
> = {
  whatsapp: {
    label: 'WhatsApp',
    className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  webchat: {
    label: 'WebChat',
    className: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  internal: {
    label: 'Interno',
    className: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  },
  api: {
    label: 'API',
    className: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
};

export function ChannelBadge({ channel }: { channel: MessageChannel }) {
  const style = CHANNEL_STYLES[channel];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${style.className}`}
    >
      {style.label}
    </span>
  );
}
