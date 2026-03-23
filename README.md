# NaRotta - Monorepo completo

Este projeto entrega um sistema funcional de base para mobilidade urbana, com:

- API backend em Fastify + TypeScript
- painel administrativo em React + Vite + TypeScript
- servidor realtime com WebSocket
- PostgreSQL + Redis
- schema SQL inicial
- Dockerfiles e `docker-compose.yml`
- `render.yaml` para deploy

## Estrutura

- `apps/backend` — API principal
- `apps/admin` — painel administrativo
- `apps/realtime` — WebSocket server
- `packages/shared` — tipos e constantes compartilhadas

## Rodando localmente

### Requisitos
- Node 20+
- PostgreSQL
- Redis

### Variáveis
Copie cada `.env.example` para `.env`.

### Backend
```bash
cd apps/backend
npm install
npm run dev
```

### Admin
```bash
cd apps/admin
npm install
npm run dev
```

### Realtime
```bash
cd apps/realtime
npm install
npm run dev
```

## Banco
Execute `apps/backend/schema.sql` no seu PostgreSQL.

## Login inicial
Crie um admin via endpoint `POST /auth/register` com `role=admin`
ou use o script de seed.

## Importante
Este projeto é uma base completa e coerente para subir no GitHub/Render.
Ele não cobre todas as integrações enterprise de uma operação global real.
