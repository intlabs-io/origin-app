// app/api/snapshots/route.ts
import { NextResponse } from 'next/server';

import { getAuthenticatedClient } from '@/lib/google-auth';
import { getGraphqlSdk } from '@/lib/graphql';
import { JsonValue, ShareFragment, isJsonObject } from '@/lib/graphql/sdk';
import getStytchClient from '@/lib/stytch/client';
import getError from '@/lib/utils/getError';
import { logger } from '@/lib/utils/logger';
import { StorageType } from '@/types';

import { getOriginS3Credential } from '../helpers/getOriginS3Credential';
import { getProcessorUrlFromSourceType } from '../helpers/getProcessorUrlFromSourceType';

// Ensure Node runtime (your SDK likely needs Node, not Edge)
export const runtime = 'nodejs';

interface RequiredSnapshotProcessorProps {
  sourceType: string;
  sourceKey: string;
  region: string;
  bucket: string;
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

const getRequestInfo = async (
  props: RequiredSnapshotProcessorProps,
  snapshotId: string,
) => {
  const { bucket, region, sourceKey, transformConfig, sourceType } = props;
  const outputKey = `${sourceKey}/snapshots/${snapshotId}`;
  const processorBaseUrl = await getProcessorUrlFromSourceType(sourceType);
  const processorUrl = `${processorBaseUrl}/transform`;
  const requestBody = {
    input: {
      storageType: StorageType.S3,
      reference: {
        prefix: `${sourceKey}/full`,
        bucket,
        region,
      },
      credential: getOriginS3Credential(),
      dataType: sourceType,
    },
    rules: transformConfig,
    output: {
      dataType: sourceType,
      storageType: StorageType.S3,
      reference: {
        prefix: outputKey,
        bucket,
        region,
      },
      credential: getOriginS3Credential(),
    },
    webhook: null,
  };

  return { requestBody, processorUrl, outputKey, processorBaseUrl };
};

const getRequiredProcessorProps = (
  share: ShareFragment,
): RequiredSnapshotProcessorProps => {
  const { transform_config, source } = share;

  if (!isJsonObject(source?.storage_connection_info)) {
    throw new Error(
      'share.source.storage_connection_info was missing or malformed.',
    );
  }

  const key =
    typeof source.storage_connection_info.key === 'string' &&
    source.storage_connection_info.key;
  if (!key || typeof key !== 'string') {
    throw new Error(
      'Missing S3 key expected at share.source.storage_connection_info.key.',
    );
  }

  const region =
    typeof source.storage_connection_info.region === 'string' &&
    source.storage_connection_info.region;
  if (!region || typeof region !== 'string') {
    throw new Error(
      'Missing S3 region expected at share.source.storage_connection_info.region.',
    );
  }

  const bucket =
    typeof source.storage_connection_info.bucket === 'string' &&
    source.storage_connection_info.bucket;
  if (!bucket || typeof bucket !== 'string') {
    throw new Error(
      'Missing S3 bucket expected at share.source.storage_connection_info.bucket.',
    );
  }

  if (!Array.isArray(transform_config)) {
    throw new Error('share.transformConfig was missing or malformed.');
  }

  return {
    sourceKey: key,
    region,
    bucket,
    sourceType: source.type,
    transformConfig: transform_config,
  };
};

// POST /api/snapshots
export async function POST(req: Request) {
  const client = getStytchClient();

  // Get access token for M2M client
  const tokenResponse = await client.m2m.token({
    client_id: process.env.STYTCH_M2M_CLIENT_ID!,
    client_secret: process.env.STYTCH_M2M_CLIENT_SECRET!,
  });

  if (!tokenResponse.access_token) {
    return new Response('Failed to get access token for M2M client', {
      status: 500,
    });
  }

  // Get GraphQL SDK with M2M client access token
  const sdk = getGraphqlSdk('nextjs', tokenResponse.access_token);

  try {
    const body = await req.json();
    const { snapshotId } = body as { snapshotId?: string };

    if (!snapshotId || typeof snapshotId !== 'string') {
      return NextResponse.json(
        { message: 'Missing snapshot id expected at req.body.snapshotId.' },
        { status: 400 },
      );
    }

    const getSnapshotResult = await sdk.GetSnapshot({ id: snapshotId });
    const snapshot = getSnapshotResult.origin_snapshot_by_pk;

    if (!snapshot) {
      return NextResponse.json(
        {
          message: `Could not fetch snapshot with id: ${snapshotId}. Result came back empty.`,
        },
        { status: 400 },
      );
    }

    const share = snapshot.share;
    const requiredProps = getRequiredProcessorProps(share);
    const { region, bucket } = requiredProps;

    const { requestBody, processorUrl, outputKey, processorBaseUrl } =
      await getRequestInfo(requiredProps, snapshotId);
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
    const msg = getError(e).message;
    logger.error(`Error creating preview: ${msg}`);
    return NextResponse.json({ message: msg }, { status: 500 });
  }
}
