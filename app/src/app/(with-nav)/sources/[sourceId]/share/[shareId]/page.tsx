'use client';

import { useParams } from 'next/navigation';

import { useMemoizedSearchParam } from '@/lib/utils/useMemoizedSearchParams';

import SharePage from '../SharePage';

export default function EditSharePage() {
  const { sourceId, shareId } = useParams<{
    sourceId: string;
    shareId: string;
  }>();
  const prefillShareId = useMemoizedSearchParam('prefillShareId');
  if (!sourceId) return <span>Routing Error: No source id</span>; // shouldn't be possible unless routing is broken

  return (
    <SharePage
      shareId={shareId || undefined}
      sourceId={sourceId}
      prefillShareId={prefillShareId || undefined}
    />
  );
}
