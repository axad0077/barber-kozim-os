# BARBER KOZIM OS

BARBER KOZIM OS is planned as a bilingual salon-management system for a local barbershop in Kokand, Uzbekistan.

The product will support appointment scheduling, client profiles, visit and service history, barber schedules, loyalty points, financial analytics, Telegram notifications, online booking, role-based access, mobile-first usage, offline-friendly behavior, and Russian and Uzbek interfaces.

## Current Status

This repository contains the production foundation scaffold:

- Next.js App Router application shell.
- TypeScript configuration.
- Tailwind CSS configuration.
- Prisma schema targeting PostgreSQL.
- Health-check API route at `/api/health`.
- Foundation documentation for architecture, roadmap, project state, and security.

Business workflows, authentication UI, Telegram integration, public booking, and production database connections are intentionally not implemented yet.

## Target Stack

- Next.js with TypeScript
- Next.js App Router
- Tailwind CSS
- PostgreSQL
- Prisma ORM
- Secure authentication with role-based authorization
- PWA-compatible responsive architecture
- Vercel-compatible deployment
- Telegram Bot API integration in a later phase

## Documentation

- [PROJECT_STATE.md](./PROJECT_STATE.md) tracks the current repository state and audit findings.
- [ARCHITECTURE.md](./ARCHITECTURE.md) defines the proposed architecture, folder structure, database entities, roles, and appointment lifecycle.
- [ROADMAP.md](./ROADMAP.md) defines MVP scope and implementation phases.
- [SECURITY.md](./SECURITY.md) defines security, privacy, and operational requirements.
- [.env.example](./.env.example) lists required environment variables without secrets.

## Non-Goals For This Foundation Step

- No complete application build.
- No Telegram bot creation.
- No external service connections.
- No deployment.
- No localStorage or SQLite-only production database architecture.

## Development

Install dependencies:

```bash
npm install
```

Run validation:

```bash
npm run lint
npm run typecheck
npm run build
npx prisma validate
```

## Next Engineering Task

Implement secure authentication and authorization foundations for `OWNER`, `ADMIN`, and `BARBER` roles. Do not implement appointment workflows until server-side access control and audit logging are in place.
