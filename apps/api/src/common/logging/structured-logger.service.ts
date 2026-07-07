import type { LoggerService, LogLevel } from "@nestjs/common";

interface LogEntry {
  level: LogLevel;
  message: string;
  context?: string;
  trace?: string;
  timestamp: string;
}

/**
 * Logger estructurado en JSON (una línea por evento) para que los logs
 * sean parseables por herramientas de observabilidad (CLAUDE.md §41).
 * No registra nunca el contenido completo de mensajes o documentos; los
 * módulos que manejen datos sensibles deben registrar solo identificadores.
 */
export class StructuredLogger implements LoggerService {
  log(message: unknown, context?: string): void {
    this.write("log", message, context);
  }

  error(message: unknown, trace?: string, context?: string): void {
    this.write("error", message, context, trace);
  }

  warn(message: unknown, context?: string): void {
    this.write("warn", message, context);
  }

  debug(message: unknown, context?: string): void {
    this.write("debug", message, context);
  }

  verbose(message: unknown, context?: string): void {
    this.write("verbose", message, context);
  }

  private write(level: LogLevel, message: unknown, context?: string, trace?: string): void {
    const entry: LogEntry = {
      level,
      message: typeof message === "string" ? message : JSON.stringify(message),
      context,
      trace,
      timestamp: new Date().toISOString(),
    };
    process.stdout.write(`${JSON.stringify(entry)}\n`);
  }
}
