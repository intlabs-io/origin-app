// app/api/previews/route.ts
import { NextResponse } from 'next/server';
import { v4 as randomUUID } from 'uuid';

import { getAuthenticatedClient } from '@/lib/google-auth';
import { JsonValue, isJsonObject } from '@/lib/graphql/sdk';
import getError from '@/lib/utils/getError';
import { logger } from '@/lib/utils/logger';
import { SourceType, StorageType } from '@/types';

import { getOriginS3Credential } from '../helpers/getOriginS3Credential';
import { getProcessorUrlFromSourceType } from '../helpers/getProcessorUrlFromSourceType';

// Ensure Node APIs are available
export const runtime = 'nodejs';
// This route is dynamic (no static caching)
export const dynamic = 'force-dynamic';

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null;

interface RequiredPreviewProcessorProps {
  sourceType: string;
  sourceKey: string;
  region: string;
  bucket: string;
  pageNumber: number | undefined;
  transformConfig: JsonValue[];
}

const doTransform = async (
  client: Awaited<ReturnType<typeof getAuthenticatedClient>>,
  processorUrl: string,
  transformRequestBody: JsonValue,
) => {
  return client.fetch(processorUrl, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    method: 'POST',
    body: JSON.stringify(transformRequestBody),
  });
};

const getInputKey = async (
  props: RequiredPreviewProcessorProps,
): Promise<string> => {
  const { sourceType, sourceKey, pageNumber } = props;

  let inputKey: string | undefined;

  if (
    sourceType === SourceType.PDF ||
    sourceType === SourceType.DOCX ||
    sourceType === SourceType.PPTX
  ) {
    return `${sourceKey}/pages/${pageNumber || 1}.pdf`;
  } else if (
    sourceType === SourceType.XLSX ||
    sourceType === SourceType.JSON ||
    sourceType === SourceType.JSONL
  ) {
    inputKey =
      pageNumber === undefined
        ? `${sourceKey}/full`
        : `${sourceKey}/pages/${pageNumber}.json`;
  } else if (sourceType === SourceType.CSV) {
    inputKey =
      pageNumber === undefined
        ? `${sourceKey}/full`
        : `${sourceKey}/pages/${pageNumber}.csv`;
  }

  if (!inputKey) {
    throw new Error(
      `Could not determine inputKey for props: ${JSON.stringify(props)}`,
    );
  }

  return inputKey;
};

const getRequestInfo = async (props: RequiredPreviewProcessorProps) => {
  const { bucket, region, sourceKey, transformConfig, sourceType } = props;
  const outputKey = `${sourceKey}/previews/${randomUUID()}`;
  const baseUrl = getProcessorUrlFromSourceType(sourceType);

  // Ethan: there is probably a better way to do this, especially if more
  // processors need to have custom transform endpoints. But for now...
  const processorUrl =
    sourceType === SourceType.XLSX
      ? `${baseUrl}/transform-json`
      : `${baseUrl}/transform`;

  const inputKey = await getInputKey(props);

  const requestBody = {
    input: {
      storageType: StorageType.S3,
      reference: { prefix: inputKey, bucket, region },
      credential: getOriginS3Credential(),
      dataType: sourceType,
    },
    rules: transformConfig,
    output: {
      dataType: sourceType,
      storageType: StorageType.S3,
      reference: { prefix: outputKey, bucket, region },
      credential: getOriginS3Credential(),
    },
    webhook: null,
  } as const;

  return { requestBody, processorUrl, outputKey, processorBaseUrl: baseUrl };
};

const getRequiredProcessorPropsFromBody = (
  body: Record<string, unknown>,
): RequiredPreviewProcessorProps => {
  const { page, transformConfig, sourceFragment } = body || {};

  if (!isJsonObject(sourceFragment))
    throw new Error('body.sourceFragment was not valid json object.');

  if (!isJsonObject(sourceFragment.storage_connection_info)) {
    throw new Error(
      'sourceFragment.storage_connection_info was not valid json object.',
    );
  }
  if (typeof sourceFragment.type !== 'string') {
    throw new Error('sourceFragment.type must be valid string');
  }
  const key =
    typeof sourceFragment.storage_connection_info.key === 'string' &&
    sourceFragment.storage_connection_info.key;
  if (!key || typeof key !== 'string') {
    throw new Error(
      'Missing S3 key expected at req.body.sourceFragment.storage_connection_info.key.',
    );
  }

  const region =
    typeof sourceFragment.storage_connection_info.region === 'string' &&
    sourceFragment.storage_connection_info.region;
  if (!region || typeof region !== 'string') {
    throw new Error(
      'Missing S3 region expected at req.body.sourceFragment.storage_connection_info.region.',
    );
  }

  const bucket =
    typeof sourceFragment.storage_connection_info.bucket === 'string' &&
    sourceFragment.storage_connection_info.bucket;
  if (!bucket || typeof bucket !== 'string') {
    throw new Error(
      'Missing S3 bucket expected at req.body.sourceFragment.storage_connection_info.bucket.',
    );
  }

  let pageNumber: number | undefined = undefined;
  if (typeof page === 'number') pageNumber = page;
  if (typeof page === 'string') {
    pageNumber = parseInt(page, 10);
    if (isNaN(pageNumber)) {
      throw new Error(
        'Invalid page string provided at req.body.page. Try providing a number, or a stringified number.',
      );
    }
  }

  if (!Array.isArray(transformConfig)) {
    throw new Error('req.body.transformConfig was missing or malformed.');
  }

  return {
    sourceKey: key,
    region,
    bucket,
    pageNumber,
    sourceType: sourceFragment.type,
    transformConfig,
  };
};

// POST /api/previews
export const POST = async (req: Request) => {
  try {
    const body = await req.json();
    if (!isObj(body)) throw new Error('Request body was missing or malformed.');

    const requiredProps = getRequiredProcessorPropsFromBody(body);
    const { region, bucket } = requiredProps;

    const { requestBody, processorUrl, outputKey, processorBaseUrl } =
      await getRequestInfo(requiredProps);
    const client = await getAuthenticatedClient(processorBaseUrl);

    const result = await doTransform(client, processorUrl, requestBody);

    if (!result.ok) {
      throw new Error(`Result was not okay. ${await result.text()}`);
    }

    return NextResponse.json(
      { key: outputKey, region, bucket },
      { status: 200 },
    );
  } catch (e) {
    logger.error(`Error creating preview: ${getError(e).message}`);
    return NextResponse.json({ message: getError(e).message }, { status: 500 });
  }
};

// Explicit 405s to mirror your previous pattern
export async function GET() {
  return NextResponse.json(
    { message: 'Method GET Not Allowed' },
    { status: 405 },
  );
}
export async function DELETE() {
  return NextResponse.json(
    { message: 'Method DELETE Not Allowed' },
    { status: 405 },
  );
}
