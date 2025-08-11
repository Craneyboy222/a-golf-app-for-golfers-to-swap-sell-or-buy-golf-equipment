import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer | Uint8Array | Blob | string): Promise<AWS.S3.ManagedUpload.SendData> => {
  return s3.upload({ Bucket: bucketName, Key: key, Body: body }).promise();
};

export const deleteFile = async (bucketName: string, key: string): Promise<AWS.S3.DeleteObjectOutput> => {
  return s3.deleteObject({ Bucket: bucketName, Key: key }).promise();
};

console.log('Storage utility loaded');