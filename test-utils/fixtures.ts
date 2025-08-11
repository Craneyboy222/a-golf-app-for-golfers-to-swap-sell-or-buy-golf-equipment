import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function seedDatabase() {
  await pool.query("INSERT INTO users (username, password_hash, email) VALUES ('testuser', 'hash', 'test@example.com')");
  await pool.query("INSERT INTO listings (user_id, title, description, price, category, condition, images) VALUES (1, 'Golf Ball', 'A nice golf ball', 10.00, 'Balls', 'New', '{}')");
}

export async function cleanupDatabase() {
  await pool.query('TRUNCATE users, listings, messages, reviews, wishlists RESTART IDENTITY CASCADE');
}