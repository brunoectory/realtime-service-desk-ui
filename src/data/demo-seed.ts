import { Message, ServiceRoom, TenantOption } from '../types/messaging';

export const DEMO_TENANTS: TenantOption[] = [
  { id: 'acme-corp', label: 'Acme Corp (Enterprise)' },
  { id: 'nova-telecom', label: 'Nova Telecom (SAC)' },
];

export const INITIAL_ROOMS: ServiceRoom[] = [
  {
    id: 'ticket-1042',
    tenantId: 'acme-corp',
    customerName: 'Mariana Souza',
    channel: 'whatsapp',
    status: 'open',
    slaMinutes: 4,
    unreadCount: 2,
  },
  {
    id: 'ticket-1043',
    tenantId: 'acme-corp',
    customerName: 'Carlos Henrique',
    channel: 'webchat',
    status: 'waiting',
    slaMinutes: 9,
    unreadCount: 1,
  },
  {
    id: 'squad-noc',
    tenantId: 'acme-corp',
    customerName: 'Canal Interno — NOC',
    channel: 'internal',
    status: 'open',
    slaMinutes: 2,
    unreadCount: 0,
  },
  {
    id: 'ticket-8801',
    tenantId: 'nova-telecom',
    customerName: 'Fernanda Lima',
    channel: 'whatsapp',
    status: 'open',
    slaMinutes: 3,
    unreadCount: 1,
  },
];

const now = Date.now();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();

export const INITIAL_MESSAGES: Record<string, Message[]> = {
  'acme-corp:ticket-1042': [
    {
      id: 'm-1',
      tenantId: 'acme-corp',
      roomId: 'ticket-1042',
      senderId: 'customer-mariana',
      senderName: 'Mariana Souza',
      channel: 'whatsapp',
      content: 'Olá! Preciso acompanhar a portabilidade de 12 linhas corporativas.',
      createdAt: minsAgo(8),
    },
    {
      id: 'm-2',
      tenantId: 'acme-corp',
      roomId: 'ticket-1042',
      senderId: 'agent-bruno',
      senderName: 'Bruno Ectory',
      channel: 'whatsapp',
      content: 'Oi Mariana! Já localizei o protocolo #48291. Vou validar a janela de ativação agora.',
      createdAt: minsAgo(5),
    },
    {
      id: 'm-3',
      tenantId: 'acme-corp',
      roomId: 'ticket-1042',
      senderId: 'customer-mariana',
      senderName: 'Mariana Souza',
      channel: 'whatsapp',
      content: 'Perfeito, fico no aguardo da confirmação para avisar o time.',
      createdAt: minsAgo(2),
    },
  ],
  'acme-corp:ticket-1043': [
    {
      id: 'm-4',
      tenantId: 'acme-corp',
      roomId: 'ticket-1043',
      senderId: 'customer-carlos',
      senderName: 'Carlos Henrique',
      channel: 'webchat',
      content: 'Boa tarde! O webhook de faturas retornou timeout há 5 minutos.',
      createdAt: minsAgo(6),
    },
  ],
  'acme-corp:squad-noc': [
    {
      id: 'm-5',
      tenantId: 'acme-corp',
      roomId: 'squad-noc',
      senderId: 'bot-monitor',
      senderName: 'Monitor Redis',
      channel: 'internal',
      content: 'Latência média Pub/Sub estável em 4ms nas 2 instâncias do Messaging Hub.',
      createdAt: minsAgo(10),
    },
  ],
  'nova-telecom:ticket-8801': [
    {
      id: 'm-6',
      tenantId: 'nova-telecom',
      roomId: 'ticket-8801',
      senderId: 'customer-fernanda',
      senderName: 'Fernanda Lima',
      channel: 'whatsapp',
      content: 'Olá! Gostaria de solicitar segunda via da fatura de novembro.',
      createdAt: minsAgo(4),
    },
  ],
};

export const DEMO_AUTO_REPLIES = [
  'Recebido por aqui! Muito obrigado pela agilidade no atendimento.',
  'Excelente, já validei desse lado e está tudo certo!',
  'Perfeito! Consegue me enviar o número do protocolo para registro?',
];
