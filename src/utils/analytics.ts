/* Analytics utilities */

import { createLogger, transports, format } from 'winston';

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'combined.log' })
  ]
});

export function logEvent(eventType: string, eventData: any): void {
  logger.info(`Event: ${eventType}`, { data: eventData });
}

export function logError(error: Error, message?: string): void {
  logger.error(`Error: ${message || error.message}`, { stack: error.stack });
}
