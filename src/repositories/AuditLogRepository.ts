import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createAuditLog(log: AuditLog): Promise<AuditLog> {
    try {
      const result = await this.pool.query(
        'INSERT INTO audit_logs (user_id, action, details) VALUES ($1, $2, $3) RETURNING *',
        [log.userId, log.action, log.details]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Unable to create audit log: ${error.message}`);
    }
  }

  async getAuditLogsByUserId(userId: number): Promise<AuditLog[]> {
    try {
      const result = await this.pool.query('SELECT * FROM audit_logs WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      throw new Error(`Unable to retrieve audit logs: ${error.message}`);
    }
  }
}