import "reflect-metadata";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { config as loadDotenv } from "dotenv";

// Resuelto contra la ubicación de este archivo (no contra process.cwd()),
// para que cargar el .env de la raíz del monorepo funcione sin importar
// cómo se invoque el proceso (pnpm --filter, node dist/main.js, Docker, etc.).
const currentDir = dirname(fileURLToPath(import.meta.url));
loadDotenv({ path: resolve(currentDir, "../../../.env") });

import { NestFactory } from "@nestjs/core";
import type { AppConfig } from "@enlaceyacedi/config";
import { AppModule } from "./app.module.js";
import { APP_CONFIG } from "./config/config.module.js";
import { StructuredLogger } from "./common/logging/structured-logger.service.js";

async function bootstrap(): Promise<void> {
  const logger = new StructuredLogger();
  const app = await NestFactory.create(AppModule, { logger });

  const config = app.get<AppConfig>(APP_CONFIG);

  app.enableCors({ origin: config.http.corsOrigin });

  await app.listen(config.http.port);
}

bootstrap().catch((error: unknown) => {
  const logger = new StructuredLogger();
  logger.error(
    error instanceof Error ? error.message : "Unknown bootstrap error",
    error instanceof Error ? error.stack : undefined,
    "Bootstrap",
  );
  process.exit(1);
});
