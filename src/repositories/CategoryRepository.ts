import { Pool } from 'pg';
import { Category } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createCategory(category: Category): Promise<Category> {
    try {
      const result = await this.pool.query(
        'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *',
        [category.name, category.description]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to create category: ${error.message}`);
    }
  }

  async getCategoryById(id: number): Promise<Category | null> {
    try {
      const result = await this.pool.query('SELECT * FROM categories WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Unable to retrieve category: ${error.message}`);
    }
  }

  async updateCategory(category: Category): Promise<Category> {
    try {
      const result = await this.pool.query(
        'UPDATE categories SET name = $1, description = $2 WHERE id = $3 RETURNING *',
        [category.name, category.description, category.id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to update category: ${error.message}`);
    }
  }

  async deleteCategory(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM categories WHERE id = $1', [id]);
    } catch (error) {
      throw new Error(`Unable to delete category: ${error.message}`);
    }
  }
}