# Yacedi Verify

Plataforma inteligente de expedientes de **ENLACE YACEDI S.A.S. DE C.V.**

Transforma conversaciones de WhatsApp en expedientes digitales estructurados, verificables, auditables y geolocalizados.

> Proyecto nuevo e independiente. No comparte código, datos ni infraestructura con ningún otro proyecto.

## Documentación

- [CLAUDE.md](./CLAUDE.md) — Plan maestro de desarrollo (fuente de verdad del proyecto).
- [docs/architecture/roadmap.md](./docs/architecture/roadmap.md) — Roadmap por fases.

## Stack

| Capa | Tecnología |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, Zod |
| Backend | NestJS, TypeScript, REST + WebSockets, OpenAPI |
| Base de datos | PostgreSQL + Prisma ORM |
| Colas | Redis + BullMQ |
| Almacenamiento | Compatible con S3 |
| WhatsApp | Baileys (desacoplado mediante adaptadores) |
| IA / OCR | Capa de proveedores desacoplada |
| Mapas | Google Maps Platform |

## Arquitectura

Monolito modular con límites de dominio claros, arquitectura basada en eventos y procesamiento asíncrono. Ver [CLAUDE.md](./CLAUDE.md) para el detalle completo.

## Estructura del monorepo (objetivo)

```
apps/
  web/          # Panel de administración (Next.js)
  api/          # Backend (NestJS)
packages/
  ui/ types/ config/ validation/ shared/
infrastructure/
  docker/ nginx/ scripts/
docs/
  architecture/ api/ database/ security/ decisions/ workflows/ whatsapp/
tests/
  integration/ e2e/
```

## Estado del proyecto

🚧 **Fase 0 — Fundación.** El proyecto está en su etapa inicial de planificación y andamiaje.
