import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createReview(review: Review): Promise<Review> {
    try {
      const result = await this.pool.query(
        'INSERT INTO reviews (reviewer_id, reviewee_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
        [review.reviewerId, review.revieweeId, review.rating, review.comment]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to create review: ${error.message}`);
    }
  }

  async getReviewsByUserId(userId: number): Promise<Review[]> {
    try {
      const result = await this.pool.query('SELECT * FROM reviews WHERE reviewee_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      throw new Error(`Unable to retrieve reviews: ${error.message}`);
    }
  }

  async deleteReview(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM reviews WHERE id = $1', [id]);
    } catch (error) {
      throw new Error(`Unable to delete review: ${error.message}`);
    }
  }
}