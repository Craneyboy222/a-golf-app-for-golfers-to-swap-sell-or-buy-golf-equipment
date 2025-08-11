import { Pool } from 'pg';
import { Listing } from '../models/Listing';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createListing(listing: Listing): Promise<Listing> {
    try {
      const result = await this.pool.query(
        'INSERT INTO listings (user_id, title, description, price, category, condition, images) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
        [listing.userId, listing.title, listing.description, listing.price, listing.category, listing.condition, listing.images]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to create listing: ${error.message}`);
    }
  }

  async getListingById(id: number): Promise<Listing | null> {
    try {
      const result = await this.pool.query('SELECT * FROM listings WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Unable to retrieve listing: ${error.message}`);
    }
  }

  async updateListing(listing: Listing): Promise<Listing> {
    try {
      const result = await this.pool.query(
        'UPDATE listings SET title = $1, description = $2, price = $3, category = $4, condition = $5, images = $6 WHERE id = $7 RETURNING *',
        [listing.title, listing.description, listing.price, listing.category, listing.condition, listing.images, listing.id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to update listing: ${error.message}`);
    }
  }

  async deleteListing(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM listings WHERE id = $1', [id]);
    } catch (error) {
      throw new Error(`Unable to delete listing: ${error.message}`);
    }
  }
}