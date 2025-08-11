import { Pool } from 'pg';

const pool = new Pool();

export class CategoryService {
  async getCategories() {
    const client = await pool.connect();
    try {
      const result = await client.query('SELECT DISTINCT category FROM listings');
      return result.rows.map(row => row.category);
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error('Category retrieval failed');
    } finally {
      client.release();
    }
  }
}