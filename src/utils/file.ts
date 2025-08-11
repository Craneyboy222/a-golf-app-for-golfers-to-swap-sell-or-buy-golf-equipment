import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

export const uploadFile = (file) => {
  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: file.filename,
    Body: file.content
  };

  return s3.upload(params).promise();
};

export const deleteFile = (filename) => {
  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: filename
  };

  return s3.deleteObject(params).promise();
};