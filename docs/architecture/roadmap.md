# Roadmap de desarrollo por fases

Basado en el plan maestro ([CLAUDE.md](../../CLAUDE.md)). Cada fase produce cambios pequeños, coherentes, revisables y comprobables. Ninguna fase se declara terminada hasta que compila, pasa typecheck, lint y pruebas relevantes.

## Fase 0 — Fundación del repositorio ✅ (en curso)

- [x] CLAUDE.md (plan maestro).
- [x] README.md.
- [x] .gitignore (protege secretos y credenciales de Baileys).
- [ ] Monorepo (pnpm workspaces): `apps/`, `packages/`, `infrastructure/`, `docs/`, `tests/`.
- [ ] Tooling compartido: TypeScript, ESLint, Prettier.
- [ ] Docker Compose de desarrollo: PostgreSQL + Redis + MinIO (S3).
- [ ] CI básico (typecheck + lint + test).

## Fase 1 — Backend base (NestJS + Prisma)

- Esqueleto NestJS con módulos por dominio.
- Prisma + PostgreSQL, primera migración.
- Configuración validada por esquema (Zod), `.env.example`.
- Health checks, logging estructurado, OpenAPI.

## Fase 2 — Auth, usuarios, roles y permisos

- AUTH, USERS, ROLES, PERMISSIONS.
- RBAC con permisos granulares (ej. `whatsapp.sessions.*`).
- Auditoría de acciones de usuarios (dominio AUDIT desde el inicio).

## Fase 3 — Frontend base (Next.js)

- Panel de administración: login, layout, navegación.
- TanStack Query, React Hook Form, Zod, Tailwind.

## Fase 4 — WhatsApp: sesiones y vinculación QR

- Interfaz `WhatsAppProvider` + `BaileysWhatsAppProvider`.
- WhatsApp Session Manager (estados: CREATED → … → CONNECTED / LOGGED_OUT).
- `WhatsAppAuthStateStore` (persistencia segura de credenciales en BD).
- QR por WebSocket al panel; expiración y regeneración.
- Reconexión controlada con backoff y límite de intentos.

## Fase 5 — Mensajería entrante/saliente

- Pipeline inbound: adapter → normalizer → deduplicación → persistencia → evento → cola BullMQ.
- Dominios: CONTACTS, CONVERSATIONS, MESSAGES.
- Cola outbound con estados (PENDING → … → SENT/FAILED).
- Deduplicación con clave de idempotencia y restricción única.

## Fase 6 — Multimedia y almacenamiento

- Descarga controlada: límite de tamaño, validación MIME, hash SHA-256.
- Almacenamiento privado S3, MESSAGE ATTACHMENTS.
- Colas: `media-download`, `document-processing`.

## Fase 7 — Expedientes (CASES) y workflows

- Ciclo de vida del expediente: NUEVO → COMPLETO / INCOMPLETO / EN REVISIÓN / RECHAZADO.
- Motor de estados y motor de workflows.
- Trámites configurables (sector telecomunicaciones como primer caso).

## Fase 8 — Orquestador conversacional e IA

- Capa de proveedores de IA desacoplada, salidas estructuradas.
- Agente conversacional: identificación de trámite, consentimiento, recopilación de datos.
- Intervención humana: AI_ACTIVE / HUMAN_ACTIVE / AI_PAUSED.

## Fase 9 — OCR y validaciones

- Capa abstracta de proveedores OCR.
- Clasificación de documentos, análisis de calidad, extracción de campos.
- Motor de validación: comparaciones, inconsistencias, score de confianza.
- Bandejas de revisión humana.

## Fase 10 — Geolocalización

- Extracción y normalización de domicilios.
- Geocoding con Google Maps Platform.
- Comparación de ubicaciones, mapa de expedientes.

## Fase 11 — Dashboard, notificaciones y endurecimiento

- Dashboard con métricas y mapa general.
- NOTIFICATIONS, SETTINGS, INTEGRATIONS.
- Auditoría completa, revisión de seguridad, preparación de producción.

---

## Pendientes de definición

- El documento CLAUDE.md original está incompleto a partir de la sección 23 (ADMINISTRACIÓN). Las secciones restantes deben ser provistas por el propietario antes de asumir requisitos adicionales.
- Estrategia exacta de cifrado de credenciales de Baileys (diseñar y documentar antes de producción).
- Nombre definitivo del producto (provisional: Yacedi Verify).
