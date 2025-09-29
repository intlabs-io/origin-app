'use client';

import { useRouter } from 'next/navigation';
import { Suspense } from 'react';

import { getRoute } from '@/lib/utils/routes';
import { useMemoizedSearchParam } from '@/lib/utils/useMemoizedSearchParams';
import { StorageType } from '@/types';

import { DatabaseSourceForm } from '../forms/DatabaseSourceForm';
import { FileSourceForm } from '../forms/FileSourceForm';
import { RestSourceForm } from '../forms/RestSourceForm';
import { S3SourceForm } from '../forms/S3SourceForm';

function NewSourcePageContent() {
  const storageType = useMemoizedSearchParam('storageType');
  const router = useRouter();

  if (storageType === StorageType.S3) return <S3SourceForm />;
  if (storageType === StorageType.RDB) return <DatabaseSourceForm />;
  if (storageType === StorageType.REST) return <RestSourceForm />;
  if (storageType === StorageType.FILE) return <FileSourceForm />;
  router.replace(getRoute('source-list'));

  return null;
}

export default function NewSourcePage() {
  return (
    <Suspense>
      <NewSourcePageContent />
    </Suspense>
  );
}
