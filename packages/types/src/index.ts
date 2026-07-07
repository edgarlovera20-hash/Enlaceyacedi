/**
 * Tipos utilitarios compartidos entre apps/api y apps/web.
 *
 * Los modelos de dominio (contactos, expedientes, sesiones de WhatsApp, etc.)
 * se agregan aquí a partir de la Fase 3+, una vez aprobado el ERD
 * correspondiente (ver CLAUDE.md §36). Este paquete inicia deliberadamente
 * vacío de dominio para no asumir requisitos no documentados.
 */

export type Nullable<T> = T | null;

export type ISODateString = string;

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
