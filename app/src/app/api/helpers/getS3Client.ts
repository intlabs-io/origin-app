import { S3Client } from '@aws-sdk/client-s3';
import 'server-only';

export const getS3Client = (region: string) => {
  return new S3Client({
    region,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID!,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
    },
  });
};
