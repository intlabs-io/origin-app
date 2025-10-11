'use client';

import { useParams } from 'next/navigation';

import SourceDetailsPage from './SourceDetailsPage';

export default function SourceDetails() {
  const { sourceId } = useParams<{ sourceId: string }>();

  if (!sourceId) return <span>Routing Error: No source id</span>; // shouldn't be possible for user to see unless routing is broken
  return <SourceDetailsPage sourceId={sourceId} />;
}
