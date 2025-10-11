'use client';

import { useParams } from 'next/navigation';

import { useSwrWithGraphqlSdk } from '@/lib/graphql/hooks';

import DocumentEditor from '../../components/DocumentEditor';
import { Policy } from '../../types';

export default function EditPolicy() {
  const { id } = useParams<{ id: string }>();
  const {
    data: policy,
    isLoading,
    error,
  } = useSwrWithGraphqlSdk('GetPolicy', { id });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Failed to load policy.</div>;
  if (!policy?.origin_policy_by_pk) return <div>Policy not found.</div>;

  return (
    <div>
      <DocumentEditor
        editData={policy?.origin_policy_by_pk as Policy}
        error={error}
      />
    </div>
  );
}
