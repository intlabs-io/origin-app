import { isJsonObject } from '@/lib/graphql/sdk';

export const uploadFileToS3 = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch('/api/s3', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }

  const json = await res.json();

  if (!isJsonObject(json))
    throw new Error('Response was not valid json object.');

  if (!json.key) throw new Error('No s3 key returned');
  if (typeof json.key !== 'string') throw new Error('s3 key must be a string');

  if (!json.region) throw new Error('No s3 region returned');
  if (typeof json.region !== 'string') {
    throw new Error('s3 region must be a string');
  }

  if (!json.bucket) throw new Error('No s3 bucket returned');
  if (typeof json.bucket !== 'string') {
    throw new Error('s3 bucket must be a string');
  }

  if (!json.mimetype) throw new Error('No mimetype returned');
  if (typeof json.mimetype !== 'string') {
    throw new Error('mimetype must be a string');
  }

  if (typeof json.totalPages === 'undefined' || json.totalPages === null) {
    throw new Error('No totalPages returned');
  }
  const totalPagesNum = Number(json.totalPages);
  if (
    !Number.isFinite(totalPagesNum) ||
    !Number.isInteger(totalPagesNum) ||
    totalPagesNum < 0
  ) {
    throw new Error('totalPages must be a positive integer');
  }
  const totalPages = totalPagesNum;

  const attributes =
    json.attributes && isJsonObject(json.attributes) ? json.attributes : null;

  const { key, region, bucket, mimetype } = json;

  return {
    key,
    region,
    bucket,
    mimetype,
    totalPages,
    attributes,
  };
};
