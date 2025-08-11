import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';
import logger from '../utils/logger';

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

const s3 = new AWS.S3();

// File upload service using S3
export const upload = multer({
  storage: multerS3({
    s3,
    bucket: process.env.AWS_S3_BUCKET!,
    acl: 'public-read',
    key: (req, file, cb) => {
      cb(null, `${Date.now().toString()}-${file.originalname}`);
    },
  }),
}).single('file');

export const uploadFile = (req, res, next) => {
  upload(req, res, (error) => {
    if (error) {
      logger.error(`File upload error: ${error.message}`);
      return res.status(500).json({ message: 'File upload failed' });
    }
    next();
  });
};