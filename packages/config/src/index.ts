import { envSchema, type Env } from "./env-schema.js";

export type { Env } from "./env-schema.js";
export { envSchema } from "./env-schema.js";

export interface AppConfig {
  env: Env["NODE_ENV"];
  http: {
    port: number;
    corsOrigin: string;
  };
  database: {
    url: string;
  };
  redis: {
    host: string;
    port: number;
    password?: string;
  };
  storage: {
    endpoint: string;
    region: string;
    bucket: string;
    accessKeyId: string;
    secretAccessKey: string;
    forcePathStyle: boolean;
  };
  auth: {
    jwtSecret: string;
    jwtExpiresIn: string;
  };
}

/**
 * Valida `process.env` (o el objeto que se le pase) contra el esquema y
 * devuelve una configuración tipada. Lanza un error legible si falta o es
 * inválida alguna variable, sin exponer nunca valores de variables
 * sensibles en el mensaje (CLAUDE.md §37, §41).
 */
export function loadConfig(source: NodeJS.ProcessEnv = process.env): AppConfig {
  const result = envSchema.safeParse(source);

  if (!result.success) {
    const invalidKeys = result.error.issues.map((issue) => issue.path.join(".")).join(", ");
    throw new Error(
      `Configuración de entorno inválida. Revisa las variables: ${invalidKeys}. ` +
        "Consulta .env.example para conocer las variables requeridas.",
    );
  }

  const env = result.data;

  return {
    env: env.NODE_ENV,
    http: {
      port: env.API_PORT,
      corsOrigin: env.CORS_ORIGIN,
    },
    database: {
      url: env.DATABASE_URL,
    },
    redis: {
      host: env.REDIS_HOST,
      port: env.REDIS_PORT,
      password: env.REDIS_PASSWORD,
    },
    storage: {
      endpoint: env.STORAGE_ENDPOINT,
      region: env.STORAGE_REGION,
      bucket: env.STORAGE_BUCKET,
      accessKeyId: env.STORAGE_ACCESS_KEY_ID,
      secretAccessKey: env.STORAGE_SECRET_ACCESS_KEY,
      forcePathStyle: env.STORAGE_FORCE_PATH_STYLE,
    },
    auth: {
      jwtSecret: env.JWT_SECRET,
      jwtExpiresIn: env.JWT_EXPIRES_IN,
    },
  };
}
