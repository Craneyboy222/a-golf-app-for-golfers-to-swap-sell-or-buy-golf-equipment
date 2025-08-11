import { Pool } from 'pg';

const pool = new Pool();

export class ReviewService {
  async addReview(reviewerId: number, revieweeId: number, rating: number, comment: string) {
    const client = await pool.connect();
    try {
      const result = await client.query(
        'INSERT INTO reviews (reviewer_id, reviewee_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING id',
        [reviewerId, revieweeId, rating, comment]
      );
      return { reviewId: result.rows[0].id };
    } catch (error) {
      console.error('Error adding review:', error);
      throw new Error('Review submission failed');
    } finally {
      client.release();
    }
  }

  async getReviewsForUser(userId: number) {
    const client = await pool.connect();
    try {
      const result = await client.query('SELECT * FROM reviews WHERE reviewee_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching reviews:', error);
      throw new Error('Review retrieval failed');
    } finally {
      client.release();
    }
  }
}