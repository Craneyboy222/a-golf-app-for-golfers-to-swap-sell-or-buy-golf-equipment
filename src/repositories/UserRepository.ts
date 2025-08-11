import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createUser(user: User): Promise<User> {
    try {
      const result = await this.pool.query(
        'INSERT INTO users (username, password_hash, email, profile_picture) VALUES ($1, $2, $3, $4) RETURNING *',
        [user.username, user.passwordHash, user.email, user.profilePicture]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to create user: ${error.message}`);
    }
  }

  async getUserById(id: number): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Unable to retrieve user: ${error.message}`);
    }
  }

  async getUserByUsername(username: string): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE username = $1', [username]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Unable to retrieve user: ${error.message}`);
    }
  }

  async updateUser(user: User): Promise<User> {
    try {
      const result = await this.pool.query(
        'UPDATE users SET username = $1, password_hash = $2, email = $3, profile_picture = $4 WHERE id = $5 RETURNING *',
        [user.username, user.passwordHash, user.email, user.profilePicture, user.id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to update user: ${error.message}`);
    }
  }

  async deleteUser(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM users WHERE id = $1', [id]);
    } catch (error) {
      throw new Error(`Unable to delete user: ${error.message}`);
    }
  }
}