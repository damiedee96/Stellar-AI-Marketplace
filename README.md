# Stellar AI Marketplace

> A decentralized marketplace for discovering, accessing, and paying for AI-powered services using the Stellar network.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Stellar Network](https://img.shields.io/badge/Stellar-Testnet-purple)](https://stellar.org)
[![Soroban](https://img.shields.io/badge/Soroban-Smart%20Contracts-cyan)](https://stellar.org/soroban)

## Overview

Stellar AI Marketplace turns specialized AI capabilities into **programmable economic services** — discoverable, purchasable, and settled on-chain. It supports:

- **Human users** buying AI services via a web marketplace
- **Businesses** integrating AI via REST API
- **Autonomous AI agents** discovering and purchasing services machine-to-machine

## Monorepo Structure

```
stellar-ai-marketplace/
├── apps/
│   ├── web/          # Next.js 14 frontend (marketplace + provider dashboard)
│   └── api/          # Node.js/Express REST API + Prisma ORM
├── packages/
│   ├── contracts/    # Soroban smart contracts (Rust)
│   │   ├── registry/     # AI Service Registry contract
│   │   ├── payment/      # Payment & fee-splitting contract
│   │   ├── reputation/   # On-chain reputation contract
│   │   └── license/      # Access control & licensing contract
│   └── sdk/          # TypeScript SDK for developers & agents
└── docker-compose.yml
```

## Quick Start

### Prerequisites

- Node.js ≥ 20
- Docker & Docker Compose
- Rust + `soroban-cli` (for contract development)

### 1. Clone & install

```bash
git clone https://github.com/damiedee96/Stellar-AI-Marketplace.git
cd Stellar-AI-Marketplace
cp .env.example .env
npm install
```

### 2. Start with Docker Compose

```bash
docker-compose up -d
```

This starts PostgreSQL, Redis, the API (port 4000), and the web app (port 3000).

### 3. Run migrations

```bash
cd apps/api
npx prisma migrate dev
```

### 4. Run locally (without Docker)

```bash
# Terminal 1 — API
cd apps/api
npm run dev

# Terminal 2 — Web
cd apps/web
npm run dev
```

## Apps

### Web App (`apps/web`)

Next.js 14 app with:
- Landing page with featured services & category browser
- `/marketplace` — searchable, filterable service listing
- `/marketplace/[id]` — service detail with pricing & reviews
- `/dashboard` — provider dashboard with revenue charts & service management
- Stellar wallet connect (Freighter / Albedo integration point)

### API (`apps/api`)

Express REST API with:

| Route | Description |
|---|---|
| `POST /api/v1/auth/register` | Register with email or Stellar wallet |
| `POST /api/v1/auth/login` | Email/password login |
| `POST /api/v1/auth/wallet` | Wallet-based authentication |
| `GET  /api/v1/services` | Search & filter services |
| `POST /api/v1/services` | Publish a new AI service |
| `GET  /api/v1/services/:id/schema` | Machine-readable schema for agents |
| `POST /api/v1/payments/initiate` | Build unsigned Stellar transaction |
| `POST /api/v1/payments/confirm` | Submit signed transaction & get access token |
| `POST /api/v1/execute` | Execute a service after payment |
| `GET  /api/v1/agents/discover` | AI-to-AI service discovery |
| `POST /api/v1/agents/purchase` | Programmatic agent purchase |

## Soroban Contracts (`packages/contracts`)

Four Rust contracts deployable to Stellar/Soroban:

| Contract | Purpose |
|---|---|
| `registry` | On-chain service registry, publish/deactivate services |
| `payment` | Process payments with automated marketplace fee split |
| `reputation` | Submit ratings, track provider completions on-chain |
| `license` | Issue/revoke time-limited and quota-limited access licenses |

### Build contracts

```bash
cd packages/contracts
cargo build --target wasm32-unknown-unknown --release
```

## SDK (`packages/sdk`)

TypeScript SDK for developers and AI agents:

```typescript
import { StellarAIClient, ServiceRegistry, PaymentService, ExecutionService } from '@stellar-ai/sdk';

const client = new StellarAIClient({ apiUrl: 'https://api.stellerai.market', authToken: 'JWT' });

// Discover services
const registry = new ServiceRegistry(client);
const { data: services } = await registry.search({ category: 'Language & Chat' });

// Pay for a service
const payment = new PaymentService(client);
const { transactionXdr } = await payment.initiate({ serviceId: 'svc-123', pricingModel: 'per_use' });
// Sign XDR with wallet...
const { accessToken } = await payment.confirm({ signedXdr, serviceId: 'svc-123' });

// Execute the service
const exec = new ExecutionService(client);
const result = await exec.run({
  serviceId:   'svc-123',
  accessToken,
  input:       { prompt: 'Summarize this article...' },
});
```

## Implementation Phases

| Phase | Status | Scope |
|---|---|---|
| Phase 1 – MVP | 🏗 In Progress | Service registry, marketplace UI, basic Stellar payments |
| Phase 2 – Commerce | ⬜ Planned | Pay-per-use, subscriptions, prepaid credits, provider analytics |
| Phase 3 – Agent Integration | ⬜ Planned | Machine-readable registry, AI-to-AI commerce, SDK |
| Phase 4 – Ecosystem | ⬜ Planned | Reputation oracle, programmable licensing, escrow |

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React 18, Tailwind CSS |
| Backend | Node.js, Express, Prisma, PostgreSQL |
| Caching / Queues | Redis |
| Blockchain | Stellar, Soroban smart contracts (Rust) |
| Payments | Stellar SDK, Freighter / Albedo wallet |
| Storage | AWS S3 / IPFS |
| Infrastructure | Docker, AWS / GCP |

## Contributing

Pull requests are welcome. Please open an issue first to discuss major changes.

## License

MIT
