import * as winston from 'winston';

export class LoggerService {
  private logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      level: 'error',
      format: winston.format.json(),
      transports: [
        new winston.transports.File({ filename: 'error.log' }),
      ],
    });
  }

  error(message: string, context?: Record<string, any>): void {
    this.logger.error(message, context);
  }
}