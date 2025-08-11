import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const queryDatabase = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    const start = Date.now();
    const res = await client.query(text, params);
    const duration = Date.now() - start;
    console.log('executed query', { text, duration, rows: res.rowCount });
    return res;
  } finally {
    client.release();
  }
};

export const setupIndexes = async () => {
  await queryDatabase('CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);');
  await queryDatabase('CREATE INDEX IF NOT EXISTS idx_listings_user_id ON listings(user_id);');
  await queryDatabase('CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);');
};