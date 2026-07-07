import "reflect-metadata";
import { resolve } from "node:path";
import { config as loadDotenv } from "dotenv";

loadDotenv({ path: resolve(process.cwd(), "../../.env") });

import { NestFactory } from "@nestjs/core";
import type { AppConfig } from "@enlaceyacedi/config";
import { AppModule } from "./app.module.js";
import { APP_CONFIG } from "./config/config.module.js";
import { StructuredLogger } from "./common/logging/structured-logger.service.js";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    logger: new StructuredLogger(),
  });

  const config = app.get<AppConfig>(APP_CONFIG);

  app.enableCors({ origin: config.http.corsOrigin });

  await app.listen(config.http.port);
}

bootstrap();
