/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Days to retain backups
  storage: 'AWS_S3',
  bucketName: process.env.BACKUP_BUCKET_NAME || 'golf-equipment-backup',
  region: process.env.BACKUP_REGION || 'us-east-1',
  encryption: true
};
