/* Constants */

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/png'];
export const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
export const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME || 'your-bucket-name';
export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'your-stripe-key';