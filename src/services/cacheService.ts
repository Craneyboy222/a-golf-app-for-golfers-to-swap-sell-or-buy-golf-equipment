import Redis from 'ioredis';

const redis = new Redis();

// Cache service using Redis
export const setCache = async (key: string, value: any, ttl: number) => {
  try {
    await redis.set(key, JSON.stringify(value), 'EX', ttl);
  } catch (error) {
    console.error('Cache set error:', error);
  }
};

export const getCache = async (key: string) => {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Cache get error:', error);
    return null;
  }
};