import { Pool } from 'pg';
import { Order } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createOrder(order: Order): Promise<Order> {
    try {
      const result = await this.pool.query(
        'INSERT INTO orders (user_id, listing_id, amount, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [order.userId, order.listingId, order.amount, order.status]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to create order: ${error.message}`);
    }
  }

  async getOrderById(id: number): Promise<Order | null> {
    try {
      const result = await this.pool.query('SELECT * FROM orders WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Unable to retrieve order: ${error.message}`);
    }
  }

  async updateOrder(order: Order): Promise<Order> {
    try {
      const result = await this.pool.query(
        'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
        [order.status, order.id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to update order: ${error.message}`);
    }
  }

  async deleteOrder(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM orders WHERE id = $1', [id]);
    } catch (error) {
      throw new Error(`Unable to delete order: ${error.message}`);
    }
  }
}