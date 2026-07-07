import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

/**
 * No se conecta eagerly en onModuleInit: Prisma conecta de forma perezosa
 * en la primera consulta. Así, la app arranca y /health responde aunque la
 * base de datos esté caída; solo /health/ready (que sí consulta) lo refleja.
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
