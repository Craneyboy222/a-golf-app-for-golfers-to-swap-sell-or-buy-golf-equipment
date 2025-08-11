import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 100, checkperiod: 120 });

export const setCache = (key: string, value: any, ttl?: number): void => {
  cache.set(key, value, ttl);
};

export const getCache = (key: string): any => {
  return cache.get(key);
};

export const delCache = (key: string): void => {
  cache.del(key);
};

export const flushCache = (): void => {
  cache.flushAll();
};

console.log('Cache utility loaded');