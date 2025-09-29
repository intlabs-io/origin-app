// app/api/s3/route.ts
import { extension as extFromMime } from 'mime-types';
import { NextRequest, NextResponse } from 'next/server';
import { Readable } from 'node:stream';

import getError from '@/lib/utils/getError';
import { getSourceTypeFromMimeType } from '@/lib/utils/getSourceTypeFromMimeType';
import { logger } from '@/lib/utils/logger';

import {
  deleteFileFromS3,
  getFileAndContentTypeFromS3,
  paginateSource,
  uploadSourceFileToS3,
} from './helpers';

// Ensure Node APIs are available (not Edge)
export const runtime = 'nodejs';
// Avoid caching for dynamic S3 operations
export const dynamic = 'force-dynamic';

const ERROR_MSG_MALFORMED_REGION = 'Missing or malformed region.';
const ERROR_MSG_MALFORMED_BUCKET = 'Missing or malformed bucket.';

const getSuggestedFilename = (key: string, contentType?: string) => {
  const base = (key.split('/').pop() || 'file').split('?')[0];
  const hasExt = /\.[\dA-Za-z]+$/.test(base);
  if (hasExt) return base;

  const ext = (contentType && extFromMime(contentType)) || undefined;
  return ext ? `${base}.${ext}` : base;
};

// POST /api/s3  (multipart/form-data with fields: file, region?, bucket?)
export async function POST(req: Request) {
  try {
    const form = await req.formData();

    const file = form.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: 'Missing file expected at form field "file".' },
        { status: 400 },
      );
    }

    const region =
      (form.get('region') as string | null) ?? process.env.S3_REGION ?? '';
    const bucket =
      (form.get('bucket') as string | null) ?? process.env.S3_BUCKET ?? '';

    if (!region || typeof region !== 'string') {
      return NextResponse.json(
        { message: ERROR_MSG_MALFORMED_REGION },
        { status: 400 },
      );
    }
    if (!bucket || typeof bucket !== 'string') {
      return NextResponse.json(
        { message: ERROR_MSG_MALFORMED_BUCKET },
        { status: 400 },
      );
    }

    const sourceType = getSourceTypeFromMimeType(file.type);
    if (!sourceType)
      return NextResponse.json(
        { message: 'file.type did not map to any supported sourceType' },
        { status: 400 },
      );

    const { key, mimetype } = await uploadSourceFileToS3({
      buffer: Buffer.from(await file.arrayBuffer()),
      mimetype: file.type,
      region,
      bucket,
    });

    // paginate
    const { totalPages, attributes } = await paginateSource({
      sourceKey: key,
      bucket,
      region,
      sourceType,
    });

    return NextResponse.json(
      { key, region, bucket, mimetype, totalPages, attributes },
      { status: 200 },
    );
  } catch (e) {
    const msg = getError(e).message;
    logger.error(`Error uploading to S3: ${msg}`);
    return NextResponse.json({ message: msg }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const key = url.searchParams.get('key') ?? undefined;
    const region = (url.searchParams.get('region') ?? process.env.S3_REGION) as
      | string
      | undefined;
    const bucket = (url.searchParams.get('bucket') ?? process.env.S3_BUCKET) as
      | string
      | undefined;

    if (!key) {
      return NextResponse.json({ message: 'Missing S3 key.' }, { status: 400 });
    }
    if (!region || typeof region !== 'string') {
      return NextResponse.json(
        { message: ERROR_MSG_MALFORMED_REGION },
        { status: 400 },
      );
    }
    if (!bucket || typeof bucket !== 'string') {
      return NextResponse.json(
        { message: ERROR_MSG_MALFORMED_BUCKET },
        { status: 400 },
      );
    }

    const { stream, contentType } = await getFileAndContentTypeFromS3(
      key,
      region,
      bucket,
    );

    // TODO: right now, getSuggestedFilename isn't working
    // because snapshots are stored as binary/octet-stream.
    // We need to change the processors to not strip the mimetype from snapshots
    // (and previews, but that's not affecting anything atm)
    const filename = getSuggestedFilename(key, contentType);

    const headers = new Headers();
    headers.set(
      'Content-Disposition',
      `attachment; filename="${encodeURIComponent(filename)}"; filename*=UTF-8''${encodeURIComponent(
        filename,
      )}`,
    );
    headers.set('Content-Type', contentType || 'application/octet-stream');

    const webStream = Readable.toWeb(stream) as ReadableStream<Uint8Array>;
    return new NextResponse(webStream, { headers });
  } catch (e) {
    logger.error(`Error retrieving from S3: ' ${getError(e).message}`);
    return NextResponse.json({ message: getError(e).message }, { status: 500 });
  }
}

// DELETE /api/s3?key=...&region=...?&bucket=...?
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const key = searchParams.get('key');
    const region = searchParams.get('region') ?? process.env.S3_REGION ?? '';
    const bucket = searchParams.get('bucket') ?? process.env.S3_BUCKET ?? '';

    if (!key || typeof key !== 'string') {
      return NextResponse.json({ message: 'Missing S3 key.' }, { status: 400 });
    }
    if (!region || typeof region !== 'string') {
      return NextResponse.json(
        { message: ERROR_MSG_MALFORMED_REGION },
        { status: 400 },
      );
    }
    if (!bucket || typeof bucket !== 'string') {
      return NextResponse.json(
        { message: ERROR_MSG_MALFORMED_BUCKET },
        { status: 400 },
      );
    }

    await deleteFileFromS3(key, region, bucket);
    return new NextResponse(null, { status: 200 });
  } catch (e) {
    const msg = getError(e).message;
    logger.error(`Error deleting from S3: ${msg}`);
    return NextResponse.json({ message: msg }, { status: 500 });
  }
}
