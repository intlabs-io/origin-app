import {
  ShareFragment,
  SnapshotFragment,
  UserFragment,
  isJsonObject,
} from '@/lib/graphql/sdk';
import { SourceType } from '@/types';

export const getReasonWhyShared = (
  share: ShareFragment,
  graphqlUser: UserFragment,
) => {
  let whyAmISeeingThis =
    'This source was not shared to you,\
    nor was it shared to a group of which you are a member.\
    You should not be seeing this.';

  if (
    share.user__shares.some(
      (userShare) => userShare.user.email === graphqlUser?.email,
    )
  ) {
    whyAmISeeingThis = 'This transformed source was shared directly to you.';
  } else {
    const sharedToMyGroup = share.group__shares.find((groupShare) =>
      graphqlUser?.user__groups.some(
        (ug) => ug.group.id === groupShare.group.id,
      ),
    )?.group;
    if (sharedToMyGroup) {
      whyAmISeeingThis = `This transformed source was shared to the "${sharedToMyGroup.name}" group, of which you are a member.`;
    }
  }
  return whyAmISeeingThis;
};

export const makeSnapshotFile = async (
  snapshotId: string,
): Promise<{
  bucket: string;
  region: string;
  key: string;
}> => {
  const res = await fetch('/api/snapshots', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ snapshotId }),
  });

  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }

  const result = await res.json();
  const key = typeof result?.key === 'string' ? result.key : undefined;
  if (!key) throw new Error('No s3 key returned;');

  const region = typeof result?.region === 'string' ? result.region : undefined;
  if (!region) throw new Error('No s3 region returned');

  const bucket = typeof result?.bucket === 'string' ? result.bucket : undefined;
  if (!bucket) throw new Error('No s3 bucket returned');

  return { key, region, bucket };
};

const addExtensionIfNecessary = (filename: string, sourceType: string) => {
  const hasExt = /\.[\dA-Za-z]+$/.test(filename);
  if (hasExt) return filename;
  if (sourceType === SourceType.PDF) return `${filename}.pdf`;
  if (sourceType === SourceType.JSON) return `${filename}.json`;
  if (sourceType === SourceType.XLSX) return `${filename}.xlsx`;
  return filename;
};

export const downloadSnapshotFromS3 = async (
  snapshot: SnapshotFragment,
  share: ShareFragment,
) => {
  const { storage_connection_info: storageConnectionInfo } = snapshot;
  if (!isJsonObject(storageConnectionInfo))
    throw new Error('storageConnectionInfo was malformed.');

  const key =
    typeof storageConnectionInfo?.key === 'string'
      ? storageConnectionInfo.key
      : undefined;
  if (!key) throw new Error('No s3 key in storageConnectionInfo');

  const region =
    typeof storageConnectionInfo?.region === 'string'
      ? storageConnectionInfo.region
      : undefined;
  if (!region) throw new Error('No s3 region in storageConnectionInfo');

  const bucket =
    typeof storageConnectionInfo?.bucket === 'string'
      ? storageConnectionInfo.bucket
      : undefined;
  if (!bucket) throw new Error('No s3 bucket in storageConnectionInfo');

  const res = await fetch(
    `/api/s3?key=${encodeURIComponent(key)}&region=${encodeURIComponent(region)}&bucket=${encodeURIComponent(bucket)}`,
  );

  if (!res.ok) throw new Error(`Failed to download file: ${res.statusText}`);

  const blob = await res.blob();

  const filename = addExtensionIfNecessary(
    `${share.source.name}-${new Date(snapshot.created_at).getTime()}`,
    share.source.type,
  );

  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 0);

  URL.revokeObjectURL(blobUrl); // Optional cleanup
};
