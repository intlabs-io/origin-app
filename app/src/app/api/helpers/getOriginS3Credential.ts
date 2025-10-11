import 'server-only';

import { CredentialType } from '@/types';

export const getOriginS3Credential = () => ({
  resources: {
    id: process.env.S3_ACCESS_KEY_ID || '',
  },
  secrets: {
    secret: process.env.S3_SECRET_ACCESS_KEY || '',
  },
  credentialType: CredentialType.S3,
});
