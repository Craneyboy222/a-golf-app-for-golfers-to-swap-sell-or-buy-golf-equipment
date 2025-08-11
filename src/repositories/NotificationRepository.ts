import { Pool } from 'pg';
import { Notification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createNotification(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO notifications (user_id, message, read) VALUES ($1, $2, $3) RETURNING *',
        [notification.userId, notification.message, notification.read]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to create notification: ${error.message}`);
    }
  }

  async getNotificationsByUserId(userId: number): Promise<Notification[]> {
    try {
      const result = await this.pool.query('SELECT * FROM notifications WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      throw new Error(`Unable to retrieve notifications: ${error.message}`);
    }
  }

  async markAsRead(notificationId: number): Promise<void> {
    try {
      await this.pool.query('UPDATE notifications SET read = TRUE WHERE id = $1', [notificationId]);
    } catch (error) {
      throw new Error(`Unable to mark notification as read: ${error.message}`);
    }
  }
}