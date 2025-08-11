export const APP_NAME = 'GolfEquipMarket';
export const API_VERSION = 'v1';
export const SUPPORT_EMAIL = 'support@golfequipmarket.com';
export const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';
export const JWT_EXPIRATION = '1h';
export const AWS_S3_BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || 'golfequipmarket-bucket';
export const STRIPE_API_KEY = process.env.STRIPE_API_KEY || 'sk_test_default';