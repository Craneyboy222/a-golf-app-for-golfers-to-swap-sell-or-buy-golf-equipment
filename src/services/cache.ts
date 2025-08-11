import Redis from 'ioredis';

const redisClient = new Redis();

export const cacheGet = async (key: string) => {
  try {
    return await redisClient.get(key);
  } catch (error) {
    console.error('Redis GET error:', error);
    return null;
  }
};

export const cacheSet = async (key: string, value: string, expiry: number = 3600) => {
  try {
    await redisClient.set(key, value, 'EX', expiry);
  } catch (error) {
    console.error('Redis SET error:', error);
  }
};

export default redisClient;