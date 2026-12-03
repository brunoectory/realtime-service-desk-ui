# Realtime Service Desk UI

[![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)](#)
[![React](https://img.shields.io/badge/React-18-20232A?style=flat-square&logo=react&logoColor=61DAFB)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](#)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=flat-square&logo=vite&logoColor=white)](#)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-Client-010101?style=flat-square&logo=socketdotio&logoColor=white)](#)

Painel **omnichannel de atendimento em tempo real** desenvolvido em **React, TypeScript, Tailwind CSS e Vite**, projetado como interface Full Stack do microsserviço [realtime-messaging-hub](https://github.com/brunoectory/realtime-messaging-hub).

---

## Principais Recursos

- **Isolamento Multitenant:** Troca instantânea de *tenant* (empresa) com salas e histórico completamente isolados (`tenant:{tenantId}:room:{roomId}`).
- **Dois Modos de Operação:**
  - **Live Hub (Socket.IO):** Conecta diretamente ao microsserviço [realtime-messaging-hub](https://github.com/brunoectory/realtime-messaging-hub) para mensageria em tempo real distribuída via Redis Pub/Sub.
  - **Modo Demo Interativo:** Permite testar toda a interface, filtros de canal, troca de tenants e respostas simuladas com indicador de digitação sem precisar subir um backend.
- **Filtros por Canal:** WhatsApp, WebChat e Canal Interno (NOC) com contadores de não lidas e SLA por fila.
- **Métricas ao Vivo:** Indicadores de salas ativas, total de mensagens e SLA médio no cabeçalho.
- **Containerização & CI:** `Dockerfile` multi-stage com Nginx e pipeline GitHub Actions executando *typecheck*, testes (Vitest + Testing Library) e build de produção.

---

## Ecossistema Full Stack

```mermaid
flowchart LR
    UI["realtime-service-desk-ui (React + Tailwind + Socket.IO)"] <-->|"WebSocket"| Hub["realtime-messaging-hub (Node.js + Express + Socket.IO)"]
    Hub <-->|"Pub/Sub"| Redis[("Redis")]
```

---

## Como Executar

### Desenvolvimento Local

```bash
npm install
cp .env.example .env
npm run dev
```

Acesse `http://localhost:5173`.
- Para testar imediatamente sem backend, utilize o botão **Demo** (ativo por padrão).
- Para conectar ao backend real, inicie o [realtime-messaging-hub](https://github.com/brunoectory/realtime-messaging-hub) em `http://localhost:3000` e alterne para **Live Hub** no topo da tela.

### Docker (Nginx)

```bash
docker build -t realtime-service-desk-ui .
docker run -p 8080:80 realtime-service-desk-ui
```

---

## Testes e Qualidade

```bash
# Verificação de tipos TypeScript
npm run typecheck

# Testes de componentes e fluxos (Vitest + Testing Library)
npm test

# Build de produção
npm run build
```

---

## Autor

Desenvolvido por **Bruno Ectory** — [LinkedIn](https://www.linkedin.com/in/bruno-ectory) • [GitHub](https://github.com/brunoectory)
