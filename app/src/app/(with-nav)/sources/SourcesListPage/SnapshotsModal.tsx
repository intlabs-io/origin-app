'use client';

import { Download as DownloadIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { toast } from 'react-toastify';

import { OriginButton } from '@/components/atoms/OriginButton';
import OriginModal from '@/components/atoms/OriginModal';
import Spinner from '@/components/atoms/Spinner';
import { useGraphqlSdk, useGraphqlUser } from '@/lib/graphql/hooks';
import { isJsonObject } from '@/lib/graphql/sdk';
import { useGraphqlSubscription } from '@/lib/graphql/websocket';
import { cn } from '@/lib/utils/cn';
import getError from '@/lib/utils/getError';
import { getRoute } from '@/lib/utils/routes';

import {
  downloadSnapshotFromS3,
  getReasonWhyShared,
  makeSnapshotFile,
} from './helpers';

export default function SnapshotsModal({
  shareId,
}: {
  shareId: string | undefined;
}) {
  const graphqlSdk = useGraphqlSdk();
  const router = useRouter();
  const { user } = useGraphqlUser();
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const memoizedSubVars = useMemo(
    () => (shareId ? { shareId } : null),
    [shareId],
  );
  const { data: shareSubscriptionResult } = useGraphqlSubscription(
    'ShareSubscription',
    memoizedSubVars ? memoizedSubVars : undefined,
  );
  const subscribedShare =
    shareId && shareSubscriptionResult?.origin_share_by_pk?.id === shareId
      ? shareSubscriptionResult.origin_share_by_pk
      : undefined;
  const { source, snapshots } = subscribedShare || {};

  const createSnapshot = async () => {
    if (!subscribedShare) return;
    try {
      setIsCreating(true);
      const createSnapshotResult = await graphqlSdk?.CreateSnapshot({
        snapshot: {
          share_id: subscribedShare.id,
          transform_config: subscribedShare.transform_config, // lock in transform config from share
          storage_connection_info: {},
        },
      });

      const createdSnapshot = createSnapshotResult?.insert_origin_snapshot_one;

      if (createdSnapshot) {
        const storageConnectionInfo = await makeSnapshotFile(
          createdSnapshot.id,
        );
        await graphqlSdk?.SetSnapshotStorageConnectionInfo({
          snapshotId: createdSnapshot.id,
          storageConnectionInfo,
        });
      } else {
        // if this happens, something is wrong. user's shouldn't see this
        toast.error(
          'Could not create snapshot. Newly created snapshot came back empty',
        );
      }
    } catch (err) {
      toast.error(`Error creating snapshot:, ${getError(err).message}`);
    } finally {
      setIsCreating(false);
    }
  };

  const snapshotListItems = (snapshots || [])
    .filter(
      (snapshot) =>
        isJsonObject(snapshot.storage_connection_info) &&
        snapshot.storage_connection_info.key, // filter out any snapshots that don't have the key set yet - implies creation is incomplete, or failed
    )
    .map((snapshot) => {
      const createdAt = new Date(snapshot.created_at);
      return (
        <li
          key={`snapshot-${snapshot.id}`}
          className={cn('flex justify-between mt-2')}
        >
          <span>{createdAt.getTime()}</span>
          <span className="whitespace-nowrap">
            {createdAt.toLocaleTimeString()}&nbsp;
            {createdAt.toLocaleDateString()}
          </span>
          {snapshot.storage_connection_info && (
            <OriginButton
              buttonStyle="circle"
              title="Download"
              onClick={(ev) => {
                ev.stopPropagation();
                if (subscribedShare)
                  downloadSnapshotFromS3(snapshot, subscribedShare);
              }}
            >
              <DownloadIcon />
            </OriginButton>
          )}
        </li>
      );
    });

  return (
    <OriginModal
      open={!!shareId}
      loading={!subscribedShare}
      setOpen={(open) => {
        if (!open) {
          router.push(getRoute('source-list'));
        }
      }}
      titleContent={
        <span className="text-xl">
          {source?.name} ({source?.type})
        </span>
      }
      descriptionContent={
        <>
          {subscribedShare && user && getReasonWhyShared(subscribedShare, user)}
        </>
      }
      bottomBarContent={
        <>
          <OriginButton
            onClick={() => router.push(getRoute('source-list'))}
            transparent
          >
            Close
          </OriginButton>
          <OriginButton
            disabled={isCreating}
            buttonStyle="primary"
            onClick={() => createSnapshot()}
          >
            {isCreating ? (
              <>
                Creating snapshot...&nbsp;
                <Spinner />
              </>
            ) : (
              'Create Snapshot'
            )}
          </OriginButton>
        </>
      }
    >
      <h3 className="text-lg mb-2">Snapshots</h3>
      <ul className="flex flex-col">{snapshotListItems}</ul>
    </OriginModal>
  );
}
