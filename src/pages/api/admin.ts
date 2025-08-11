import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../server/db';
import { authenticateAdmin } from '../../server/middleware/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      await authenticateAdmin(req, res);
      const users = await pool.query('SELECT id, username, email, created_at FROM users');
      const listings = await pool.query('SELECT * FROM listings');

      res.status(200).json({ users: users.rows, listings: listings.rows });
    } catch (error) {
      console.error('Admin Dashboard Error:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}