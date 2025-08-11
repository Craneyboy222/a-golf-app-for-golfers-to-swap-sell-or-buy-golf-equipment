import { query } from './database';
import { logError } from './logger';

export const seedDatabase = async () => {
  try {
    // Example seed data
    await query(`INSERT INTO users (username, password_hash, email) VALUES ($1, $2, $3)`, ['admin', 'hashed_password', 'admin@example.com']);
    // Add additional seeding scripts here
  } catch (err) {
    logError('Seeding error', err);
    throw err;
  }
};