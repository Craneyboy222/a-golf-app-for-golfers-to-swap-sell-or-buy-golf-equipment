import { Request, Response, NextFunction } from 'express';
import { cacheGet, cacheSet } from '../services/cache';

export const responseCache = async (req: Request, res: Response, next: NextFunction) => {
  const key = `cache:${req.originalUrl}`;
  const cachedResponse = await cacheGet(key);
  if (cachedResponse) {
    return res.send(JSON.parse(cachedResponse));
  }

  res.sendResponse = res.send;
  res.send = (body) => {
    cacheSet(key, JSON.stringify(body));
    res.sendResponse(body);
    return res;
  };
  next();
};

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`Incoming Request: ${req.method} ${req.url}`);
  next();
};