import { Pool } from 'pg';
import ConnectionPoolService from '../services/ConnectionPoolService';

export const query = async (text: string, params?: any[]) => {
  const pool = ConnectionPoolService;
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } catch (err) {
    console.error('Database utility query error: ', err);
    throw new Error('Error executing database query');
  } finally {
    client.release();
  }
};