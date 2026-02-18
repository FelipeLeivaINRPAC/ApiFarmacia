import pino from 'pino';
import type { Logger } from '../../domain/logger/Logger.js';

export class PinoLogger implements Logger {
  private readonly logger = pino();

  info(message: string, meta?: Record<string, unknown>) {
    if (meta && typeof meta === 'object') {
      this.logger.info(meta, message);
    } else {
      this.logger.info(message);
    }
  }

  warn(message: string, meta?: Record<string, unknown>) {
    if (meta && typeof meta === 'object') {
      this.logger.warn(meta, message);
    } else {
      this.logger.warn(message);
    }
  }

  error(message: string, meta?: Record<string, unknown>) {
    if (meta && typeof meta === 'object') {
      this.logger.error(meta, message);
    } else {
      this.logger.error(message);
    }
  }

  debug(message: string, meta?: Record<string, unknown>) {
    if (meta && typeof meta === 'object') {
      this.logger.debug(meta, message);
    } else {
      this.logger.debug(message);
    }
  }
}