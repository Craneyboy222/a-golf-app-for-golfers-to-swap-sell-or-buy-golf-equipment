import { Pool } from 'pg';
import { validateData } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async query(text: string, params?: any[]) {
    const client = await this.pool.connect();
    try {
      return await client.query(text, params);
    } catch (err) {
      console.error('Database query error: ', err);
      throw new Error('Database query failed');
    } finally {
      client.release();
    }
  }

  async createUser(data: any) {
    validateData('user', data);
    const query = 'INSERT INTO users (username, password_hash, email, profile_picture) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [data.username, data.passwordHash, data.email, data.profilePicture];
    return this.query(query, values);
  }

  async getUserById(userId: number) {
    const query = 'SELECT * FROM users WHERE id = $1';
    return this.query(query, [userId]);
  }

  // Additional methods for handling other core operations...
}

export default new DatabaseService();