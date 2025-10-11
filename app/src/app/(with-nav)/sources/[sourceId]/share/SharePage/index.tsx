'use client';

import { useSwrWithGraphqlSdk } from '@/lib/graphql/hooks';

import SharePageContent from './SharePageContent';

export default function SharePage({
  shareId,
  prefillShareId,
  sourceId,
}: {
  sourceId: string;
  shareId?: string | undefined; // if shareId is undefined, it will be treated as a new share
  prefillShareId?: string | undefined; // if prefillShareId is defined, it will override shareId
}) {
  const {
    data: prefillOverrideData,
    isLoading: isLoadingPrefillOverrideShare,
  } = useSwrWithGraphqlSdk(
    'GetShare',
    prefillShareId ? { id: prefillShareId } : undefined,
  );

  const { data: shareData, isLoading: isLoadingShare } = useSwrWithGraphqlSdk(
    'GetShare',
    shareId ? { id: shareId } : undefined,
  );

  const { data: sourceData } = useSwrWithGraphqlSdk('GetSource', {
    id: sourceId,
  });

  const sourceFragment = sourceData?.origin_source_by_pk;

  const prefillOverrideShare =
    prefillOverrideData?.origin_share_by_pk || undefined;

  const shareFragment = shareData?.origin_share_by_pk;
  // const shareSubscription = useGraphqlSubscription(
  //   'ShareSubscription',
  //   shareId ? { shareId } : undefined,
  // );

  // const shareFragment = shareSubscription?.origin_share[0] || undefined;

  if (!sourceFragment || isLoadingPrefillOverrideShare || isLoadingShare)
    return <></>;

  return (
    <SharePageContent
      sourceFragment={sourceFragment}
      prefillOverrideShare={prefillOverrideShare}
      shareFragment={shareFragment || undefined}
    ></SharePageContent>
  );
}
