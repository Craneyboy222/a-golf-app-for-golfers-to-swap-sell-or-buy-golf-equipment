/* Configuration */

import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  db: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'database',
    port: parseInt(process.env.DB_PORT || '5432')
  },
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  s3Bucket: process.env.S3_BUCKET_NAME || 'your-bucket-name',
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || 'your-stripe-key'
};