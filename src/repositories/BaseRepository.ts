import { Pool } from 'pg';

export class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async query<T>(queryText: string, params: any[]): Promise<T> {
    try {
      const result = await this.pool.query(queryText, params);
      return result.rows;
    } catch (error) {
      throw new Error(`Database query error: ${error.message}`);
    }
  }
}
