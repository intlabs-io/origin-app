'use client';

import { useParams, useRouter } from 'next/navigation';

import SkeletonForm from '@/components/forms/SkeletonForm';
import { useSwrWithGraphqlSdk } from '@/lib/graphql/hooks';
import { getRoute } from '@/lib/utils/routes';
import { StorageType } from '@/types';

import { DatabaseSourceForm } from '../../forms/DatabaseSourceForm';
import { FileSourceForm } from '../../forms/FileSourceForm';
import { RestSourceForm } from '../../forms/RestSourceForm';
import { S3SourceForm } from '../../forms/S3SourceForm';

export default function SourceEditPage() {
  const { sourceId } = useParams<{ sourceId?: string }>();
  const router = useRouter();

  const { data: sourceData, isLoading } = useSwrWithGraphqlSdk(
    'GetSource',
    sourceId ? { id: sourceId } : undefined,
  );

  const source = sourceData?.origin_source_by_pk || undefined;
  const storageType = source?.storage_type;

  if (isLoading) return <SkeletonForm />;

  if (storageType === StorageType.S3) {
    return <S3SourceForm source={source} />;
  }
  if (storageType === StorageType.RDB) {
    return <DatabaseSourceForm source={source} />;
  }
  if (storageType === StorageType.REST) {
    return <RestSourceForm source={source} />;
  }
  if (storageType === StorageType.FILE) {
    return <FileSourceForm source={source} />;
  }

  router.replace(getRoute('source-list'));
  return null;
}
