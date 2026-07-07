# Roadmap de desarrollo por fases

Plan de implementación oficial, tomado de [CLAUDE.md § 42](../../CLAUDE.md#42-plan-de-implementación). Cada fase se implementa, se prueba y se documenta antes de avanzar a la siguiente (protocolo § 5). No se mezclan varias fases completas en un único cambio (§ 7).

## Fase 0 — Descubrimiento ✅

No se escribe código en esta fase. Entregables: análisis del problema, alcance del MVP, actores, casos de uso, flujos, arquitectura, módulos, modelo conceptual, estados, riesgos, estrategia de Baileys, estrategia de persistencia de sesiones, estrategia de recuperación, estrategia de seguridad.

Estado: análisis entregado y aprobado.

## Fase 1 — Fundación 🚧 (en curso)

Monorepo, frontend base, backend base, PostgreSQL + Prisma, Redis + BullMQ, autenticación, RBAC, Docker, configuración, logging, manejo de errores, health checks. Sin IA compleja todavía.

Completado:

- [x] Monorepo con pnpm workspaces (`apps/*`, `packages/*`), TypeScript, ESLint (flat config) y Prettier compartidos.
- [x] `packages/types`, `packages/config` (carga de env validada con Zod), `packages/validation`.
- [x] `apps/api`: esqueleto NestJS (config module, logger estructurado JSON, Prisma conectado sin modelos de dominio, health checks de liveness/readiness).
- [x] `apps/web`: esqueleto Next.js + Tailwind (layout, landing y login placeholder sin lógica real).
- [x] `infrastructure/docker/docker-compose.yml`: Postgres, Redis, MinIO (S3 dev).
- [x] CI (`.github/workflows/ci.yml`): install, lint, format check, typecheck, build, test.

Pendiente dentro de esta fase:

- [ ] Modelo de datos de `users/roles/permissions/user_roles` — requiere presentar el ERD y obtener aprobación explícita antes de crear la primera migración (§ 36).
- [ ] Autenticación real (login, JWT, guards) y RBAC sobre ese modelo.
- [ ] BullMQ: primera cola de referencia (se introduce junto con el primer caso de uso real que la necesite, para no crear infraestructura sin consumidor).

## Fase 2 — WhatsApp con Baileys

`WhatsAppProvider` (interfaz) + `BaileysWhatsAppProvider` (adaptador), `WhatsAppSessionManager`, persistencia de auth state, QR por WebSocket, estados de conexión, reconexión, logout, recepción/normalización/deduplicación de mensajes, colas de entrada y salida, envío de texto.

No se avanza sin probar: QR, conexión, reinicio, recuperación, mensaje entrante, mensaje saliente, duplicados, desconexión.

## Fase 3 — Conversaciones y contactos

Contactos, conversaciones, mensajes, historial, asignación de operadores, intervención humana, pausa de IA, panel de conversaciones.

## Fase 4 — Multimedia y documentos

Recepción de imágenes/PDF/documentos, descarga controlada, validación MIME, hash SHA-256, almacenamiento privado, attachments, pipeline documental.

## Fase 5 — Expedientes y workflows

`cases`, `case_types`, estados y transiciones, motor de workflows, reglas, auditoría.

## Fase 6 — OCR y extracción

Abstracción `OCRProvider`, clasificación de documentos, calidad de imagen, extracción de campos, trazabilidad de datos, confianza.

## Fase 7 — IA multiagente

Agente orquestador, agente documental, agente extractor, agente validador, agente de ubicación, agente supervisor. Toda salida estructurada y validada por esquema.

## Fase 8 — Geolocalización

Recepción de ubicación por WhatsApp, normalización de direcciones, Google Maps (Geocoding / Address Validation / Places), comparación de ubicaciones, distancias, mapa.

## Fase 9 — Validación y score

Motor de comparación, detección de inconsistencias, motor de score (`IDENTITY_SCORE`, `DOCUMENT_QUALITY_SCORE`, etc.), reglas configurables, revisión humana.

## Fase 10 — Hardening

Pruebas completas (unit, integration, e2e), seguridad, observabilidad, métricas, optimización, documentación, recuperación, backups, auditoría.

---

## Notas

- El stack, dominios, modelo de datos, seguridad y demás decisiones arquitectónicas están fijados en `CLAUDE.md` y no deben cambiarse sin autorización explícita (§ 4).
- Antes de crear migraciones (Fase 1 en adelante) se debe generar el ERD, explicar relaciones/cardinalidades/índices/restricciones/datos sensibles, definir la estrategia de credenciales de Baileys, y solicitar aprobación (§ 36).
- Nombre definitivo del producto: pendiente de confirmación (provisional: **Yacedi Verify**).
