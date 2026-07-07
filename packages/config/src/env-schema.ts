import { z } from "zod";

/**
 * Esquema de variables de entorno del backend (apps/api).
 *
 * Fuente de verdad de la configuración de la aplicación (CLAUDE.md §37):
 * los secretos viven fuera del código, se validan al arrancar y nunca se
 * registran ni exponen. Ampliar este esquema por dominio en fases
 * posteriores (WhatsApp/Baileys, IA, OCR, Mapas) en vez de leer
 * process.env directamente en el resto del código.
 */
export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  API_PORT: z.coerce.number().int().positive().default(3001),
  CORS_ORIGIN: z.string().url().default("http://localhost:3000"),

  DATABASE_URL: z.string().min(1, "DATABASE_URL es obligatorio"),

  REDIS_HOST: z.string().min(1).default("localhost"),
  REDIS_PORT: z.coerce.number().int().positive().default(6379),
  REDIS_PASSWORD: z.string().optional(),

  STORAGE_ENDPOINT: z.string().url(),
  STORAGE_REGION: z.string().min(1).default("us-east-1"),
  STORAGE_BUCKET: z.string().min(1),
  STORAGE_ACCESS_KEY_ID: z.string().min(1),
  STORAGE_SECRET_ACCESS_KEY: z.string().min(1),
  STORAGE_FORCE_PATH_STYLE: z
    .enum(["true", "false"])
    .default("true")
    .transform((value) => value === "true"),

  JWT_SECRET: z.string().min(1, "JWT_SECRET es obligatorio"),
  JWT_EXPIRES_IN: z.string().min(1).default("1h"),
});

export type Env = z.infer<typeof envSchema>;
