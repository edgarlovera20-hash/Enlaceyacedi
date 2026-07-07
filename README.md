# Yacedi Verify

Plataforma inteligente de expedientes de **ENLACE YACEDI S.A.S. DE C.V.**

Transforma conversaciones de WhatsApp en expedientes digitales estructurados, verificables, auditables y geolocalizados.

> Proyecto nuevo e independiente. No comparte código, datos ni infraestructura con ningún otro proyecto.

## Documentación

- [CLAUDE.md](./CLAUDE.md) — Plan maestro de desarrollo (fuente de verdad del proyecto).
- [docs/architecture/roadmap.md](./docs/architecture/roadmap.md) — Roadmap por fases.

## Stack

| Capa           | Tecnología                                                                     |
| -------------- | ------------------------------------------------------------------------------ |
| Frontend       | Next.js, React, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, Zod |
| Backend        | NestJS, TypeScript, REST + WebSockets, OpenAPI                                 |
| Base de datos  | PostgreSQL + Prisma ORM                                                        |
| Colas          | Redis + BullMQ                                                                 |
| Almacenamiento | Compatible con S3                                                              |
| WhatsApp       | Baileys (desacoplado mediante adaptadores)                                     |
| IA / OCR       | Capa de proveedores desacoplada                                                |
| Mapas          | Google Maps Platform                                                           |

## Arquitectura

Monolito modular con límites de dominio claros, arquitectura basada en eventos y procesamiento asíncrono. Ver [CLAUDE.md](./CLAUDE.md) para el detalle completo.

## Estructura del monorepo

```
apps/
  web/          # Panel de administración (Next.js) — apps/web
  api/          # Backend (NestJS)                 — apps/api
packages/
  types/        # Tipos TypeScript compartidos
  config/       # Carga y validación de variables de entorno (Zod)
  validation/   # Esquemas Zod compartidos
infrastructure/
  docker/       # docker-compose.yml (Postgres, Redis, MinIO)
docs/
  architecture/ # Roadmap y decisiones de arquitectura
tests/
  (por agregar en fases posteriores)
```

## Cómo empezar (desarrollo local)

Requisitos: Node.js 22+, pnpm 10+, Docker.

```bash
cp .env.example .env         # ajusta valores si hace falta
pnpm install                 # instala dependencias y genera el cliente de Prisma
pnpm docker:up                # levanta Postgres, Redis y MinIO
pnpm dev:api                  # backend NestJS en http://localhost:3001
pnpm dev:web                  # frontend Next.js en http://localhost:3000
```

Otros comandos útiles: `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test`, `pnpm docker:down`.

## Estado del proyecto

🚧 **Fase 1 — Fundación (en curso).** Monorepo, esqueleto de backend (NestJS + Prisma, sin modelos de dominio todavía) y frontend (Next.js + Tailwind), Docker Compose de desarrollo y CI están montados. Pendiente dentro de esta misma fase: modelo de datos de auth/RBAC (requiere presentar y aprobar el ERD según CLAUDE.md §36) y su implementación.
