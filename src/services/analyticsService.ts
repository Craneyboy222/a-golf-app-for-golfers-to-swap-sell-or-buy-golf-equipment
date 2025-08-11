import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

// Middleware for tracking user activity
export const trackActivity = (req: Request, res: Response, next: NextFunction) => {
  try {
    logger.info(`User activity: ${req.method} ${req.url}`);
    next();
  } catch (error) {
    console.error('Analytics tracking error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};