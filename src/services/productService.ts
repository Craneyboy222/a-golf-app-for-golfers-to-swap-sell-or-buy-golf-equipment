import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import AWS from 'aws-sdk';
import { Product, User } from '../types';

// Initialize AWS S3
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: process.env.AWS_REGION
});

// Initialize PostgreSQL pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validate request middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Product service class
class ProductService {
  // Create a new product listing
  static async createProduct(req: Request, res: Response) {
    try {
      const { title, description, price, category, condition, images } = req.body;
      const user: User = req.user;

      // Upload images to AWS S3
      const imageUrls: string[] = [];
      for (const image of images) {
        const buffer = Buffer.from(image.data, 'base64');
        const params = {
          Bucket: process.env.S3_BUCKET_NAME,
          Key: `${uuidv4()}.jpeg`,
          Body: buffer,
          ContentEncoding: 'base64',
          ContentType: 'image/jpeg'
        };
        const uploadResult = await s3.upload(params).promise();
        imageUrls.push(uploadResult.Location);
      }

      const result = await pool.query(
        'INSERT INTO listings (user_id, title, description, price, category, condition, images) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
        [user.id, title, description, price, category, condition, imageUrls]
      );

      res.status(201).json(result.rows[0]);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }

  // Get all product listings
  static async getProducts(req: Request, res: Response) {
    try {
      const { category, condition } = req.query;
      const filters: string[] = [];
      const values: any[] = [];

      if (category) {
        filters.push('category = $' + (values.length + 1));
        values.push(category);
      }
      if (condition) {
        filters.push('condition = $' + (values.length + 1));
        values.push(condition);
      }

      const query = `SELECT * FROM listings${filters.length ? ' WHERE ' + filters.join(' AND ') : ''}`;
      const result = await pool.query(query, values);

      res.status(200).json(result.rows);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }

  // Get product by ID
  static async getProductById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await pool.query('SELECT * FROM listings WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.status(200).json(result.rows[0]);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }

  // Update product by ID
  static async updateProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { title, description, price, category, condition, images } = req.body;
      const user: User = req.user;

      const result = await pool.query('SELECT * FROM listings WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }

      if (result.rows[0].user_id !== user.id) {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      // Handle image updates if necessary
      // (for simplicity, omitted here but would mirror the image upload logic in createProduct)

      await pool.query(
        'UPDATE listings SET title = $1, description = $2, price = $3, category = $4, condition = $5 WHERE id = $6',
        [title, description, price, category, condition, id]
      );

      res.status(200).json({ message: 'Product updated successfully' });
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }

  // Delete product by ID
  static async deleteProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user: User = req.user;

      const result = await pool.query('SELECT * FROM listings WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }

      if (result.rows[0].user_id !== user.id) {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      await pool.query('DELETE FROM listings WHERE id = $1', [id]);

      res.status(200).json({ message: 'Product deleted successfully' });
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  }
}

export default ProductService;
