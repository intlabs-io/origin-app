import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
} from '@aws-sdk/client-s3';
import 'server-only';
import { Readable } from 'stream';
import { v4 as randomUUID } from 'uuid';

import { getAuthenticatedClient } from '@/lib/google-auth';
import { JsonObject, isJsonObject } from '@/lib/graphql/sdk';
import { SourceType, StorageType } from '@/types';

import { getOriginS3Credential } from '../helpers/getOriginS3Credential';
import { getProcessorUrlFromSourceType } from '../helpers/getProcessorUrlFromSourceType';
import { getS3Client } from '../helpers/getS3Client';

export const uploadSourceFileToS3 = async ({
  buffer,
  mimetype = 'application/octet-stream',
  region,
  bucket,
}: {
  buffer: Buffer<ArrayBuffer>;
  mimetype: string;
  region: string;
  bucket: string;
}) => {
  const key = `${process.env.S3_GLOBAL_PREFIX || ''}/sources/${randomUUID()}`;

  const s3Client = getS3Client(region);

  await s3Client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: `${key}/full`,
      Body: buffer,
      ContentType: mimetype,
    }),
  );
  return { key, region, bucket, mimetype };
};

export const getFileAndContentTypeFromS3 = async (
  key: string,
  region: string,
  bucket: string,
): Promise<{
  stream: Readable;
  contentType: string | undefined;
}> => {
  const s3Client = getS3Client(region);

  const result = await s3Client.send(
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );

  if (!result.Body || !(result.Body instanceof Readable)) {
    throw new Error(`S3 object body for key "${key}" is not a readable stream`);
  }

  return {
    stream: result.Body,
    contentType: result.ContentType, // available on GetObject response too
  };
};

export const deleteFileFromS3 = async (
  key: string,
  region: string,
  bucket: string,
): Promise<void> => {
  const s3Client = getS3Client(region);

  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );
};

export const getJsonFromS3 = async <T>(
  key: string,
  region: string,
  bucket: string,
): Promise<T> => {
  const s3Client = getS3Client(region);
  const result = await s3Client.send(
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );

  if (!result.Body) {
    throw new Error(`No body found for key "${key}"`);
  }

  const buffer = await streamToBuffer(result.Body as Readable);
  try {
    return JSON.parse(buffer.toString('utf-8')) as T;
  } catch (e) {
    throw new Error(
      `Failed to parse JSON for key "${key}": ${(e as Error).message}`,
    );
  }
};

export async function streamToBuffer(stream: Readable): Promise<Buffer> {
  const chunks: Uint8Array[] = [];
  for await (const chunk of stream) {
    chunks.push(chunk as Uint8Array);
  }
  return Buffer.concat(chunks);
}

export const readableToBlob = async (stream: Readable): Promise<Blob> => {
  const chunks: Uint8Array[] = [];
  for await (const chunk of stream) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return new Blob(chunks); // Node.js Blob (imported from 'buffer')
};

export const paginateSource = async ({
  bucket,
  sourceKey,
  region,
  sourceType,
}: {
  bucket: string;
  region: string;
  sourceKey: string;
  sourceType: SourceType;
}): Promise<{
  totalPages: number;
  attributes: JsonObject | null;
}> => {
  const processorUrl = getProcessorUrlFromSourceType(sourceType);
  const client = await getAuthenticatedClient(processorUrl);

  const requestBody = {
    input: {
      storageType: StorageType.S3,
      reference: { prefix: `${sourceKey}/full`, bucket, region },
      credential: getOriginS3Credential(),
      dataType: sourceType,
    },
    output: {
      dataType: sourceType,
      storageType: StorageType.S3,
      reference: { prefix: `${sourceKey}`, bucket, region },
      credential: getOriginS3Credential(),
    },
  };

  const paginateResponse = await client.fetch(`${processorUrl}/paginate`, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    method: 'POST',
    body: JSON.stringify(requestBody),
  });

  if (!paginateResponse.ok) {
    throw new Error(
      `paginateSource - Processor response was not ok: ${await paginateResponse.text()}`,
    );
  }

  const json = await paginateResponse.json();

  if (!isJsonObject(json)) {
    throw new Error(
      'paginateSource - Processor response was not valid json object',
    );
  }

  const { totalPages, attributes } = json;

  const parsedTotalPages = Number(totalPages);

  if (!Number.isInteger(parsedTotalPages)) {
    throw new Error(
      'paginateSource - Processor response.totalPages waas not an integer.',
    );
  }

  return isJsonObject(attributes)
    ? { totalPages: parsedTotalPages, attributes }
    : { totalPages: parsedTotalPages, attributes: null };
};
