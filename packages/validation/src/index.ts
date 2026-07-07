/**
 * Esquemas de validación (Zod) compartidos entre apps/api y apps/web.
 *
 * Los esquemas de dominio (contactos, expedientes, documentos, etc.) se
 * agregan a partir de la Fase correspondiente. Este paquete inicia con
 * esquemas transversales de propósito general.
 */
import { z } from "zod";

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;
