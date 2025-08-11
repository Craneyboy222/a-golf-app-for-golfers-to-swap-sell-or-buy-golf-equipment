import { query } from './database';
import { logError } from './logger';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) UNIQUE,
      run_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`);
    // Add additional migration scripts here
  } catch (err) {
    logError('Migration error', err);
    throw err;
  }
};