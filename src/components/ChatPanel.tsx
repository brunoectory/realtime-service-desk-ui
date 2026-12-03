import { FormEvent, useEffect, useRef, useState } from 'react';
import { SendHorizontal, ShieldCheck } from 'lucide-react';
import { Message, ServiceRoom } from '../types/messaging';
import { ChannelBadge } from './ChannelBadge';

interface ChatPanelProps {
  room: ServiceRoom | null;
  messages: Message[];
  currentAgentId: string;
  typingUser: string | null;
  onSendMessage: (content: string) => void;
}

function formatTime(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoDate));
  } catch {
    return '';
  }
}

export function ChatPanel({
  room,
  messages,
  currentAgentId,
  typingUser,
  onSendMessage,
}: ChatPanelProps) {
  const [draft, setDraft] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, typingUser]);

  if (!room) {
    return (
      <section className="flex flex-1 items-center justify-center p-8 text-sm text-slate-400">
        Selecione uma sala de atendimento na lateral para iniciar.
      </section>
    );
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(draft);
    setDraft('');
  };

  return (
    <section className="flex flex-1 flex-col bg-slate-950">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/40 px-5 py-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm font-semibold text-white">
              {room.customerName}
            </h2>
            <ChannelBadge channel={room.channel} />
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            Sala isolada: <code className="text-sky-300">tenant:{room.tenantId}:room:{room.id}</code>
          </p>
        </div>

        <div className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 sm:flex">
          <ShieldCheck className="h-3.5 w-3.5" />
          Isolamento Multitenant
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-5">
        {messages.map((msg) => {
          const isOwn = msg.senderId === currentAgentId;
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                  isOwn
                    ? 'rounded-br-sm bg-sky-600 text-white'
                    : 'rounded-bl-sm border border-slate-800 bg-slate-900 text-slate-100'
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-4 text-[11px] opacity-75">
                  <span className="font-semibold">{msg.senderName}</span>
                  <span>{formatTime(msg.createdAt)}</span>
                </div>
                <p className="leading-relaxed">{msg.content}</p>
              </div>
            </div>
          );
        })}

        {typingUser && (
          <div className="text-xs italic text-sky-400">
            {typingUser} está digitando...
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800 bg-slate-900/60 p-4"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Responder para ${room.customerName}...`}
          aria-label="Mensagem"
          className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <SendHorizontal className="h-4 w-4" />
          Enviar
        </button>
      </form>
    </section>
  );
}
