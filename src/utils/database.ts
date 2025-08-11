import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } catch (err) {
    logError('Database query error', err);
    throw err;
  } finally {
    client.release();
  }
};

export const transaction = async (queries: { text: string; params?: any[] }[]) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const { text, params } of queries) {
      await client.query(text, params);
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    logError('Transaction error', err);
    throw err;
  } finally {
    client.release();
  }
};