import helmet from 'helmet';
import express, { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import { auditLog } from '../services/audit';

export const securityMiddleware = express.Router();

securityMiddleware.use(helmet());
securityMiddleware.use(morgan('combined', {
  stream: {
    write: (message: string) => auditLog(message.trim()),
  },
}));

securityMiddleware.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});