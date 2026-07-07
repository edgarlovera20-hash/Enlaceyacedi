import { Controller, Get, HttpStatus, Res } from "@nestjs/common";
import type { Response } from "express";
import { PrismaService } from "../prisma/prisma.service.js";

@Controller("health")
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  liveness() {
    return {
      status: "ok",
      uptimeSeconds: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get("ready")
  async readiness(@Res() res: Response): Promise<void> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      res.status(HttpStatus.OK).json({ status: "ok", timestamp: new Date().toISOString() });
    } catch {
      res.status(HttpStatus.SERVICE_UNAVAILABLE).json({
        status: "error",
        message: "database unreachable",
        timestamp: new Date().toISOString(),
      });
    }
  }
}
