'use client';

import { Suspense } from 'react';

import SourcesListPage from './SourcesListPage';

export default function SourceList() {
  return (
    <Suspense>
      <SourcesListPage />
    </Suspense>
  );
}
