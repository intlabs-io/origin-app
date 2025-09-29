'use client';

import { useParams } from 'next/navigation';

import { useMemoizedSearchParam } from '@/lib/utils/useMemoizedSearchParams';

import SharePage from './SharePage';

export default function NewSharePage() {
  const { sourceId } = useParams<{ sourceId: string }>();
  const prefillShareId = useMemoizedSearchParam('prefillShareId, ');
  if (!sourceId) return <span>Routing Error: No source id</span>; // shouldn't be possible unless routing is broken
  return (
    <SharePage
      sourceId={sourceId}
      prefillShareId={prefillShareId || undefined}
    />
  );
}
