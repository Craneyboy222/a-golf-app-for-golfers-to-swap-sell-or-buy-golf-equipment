import { Pool } from 'pg';

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function setupDatabase() {
  await pool.query('BEGIN');
}

export async function teardownDatabase() {
  await pool.query('ROLLBACK');
  await pool.end();
}