/* Image utilities */

import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export function uploadImageToS3(bucketName: string, key: string, body: Buffer, contentType: string): Promise<string> {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: body,
    ContentType: contentType,
    ACL: 'public-read'
  };

  return new Promise((resolve, reject) => {
    s3.upload(params, (error, data) => {
      if (error) {
        reject(error);
      } else {
        resolve(data.Location);
      }
    });
  });
}

export function deleteImageFromS3(bucketName: string, key: string): Promise<void> {
  const params = { Bucket: bucketName, Key: key };

  return new Promise((resolve, reject) => {
    s3.deleteObject(params, (error, data) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });
}