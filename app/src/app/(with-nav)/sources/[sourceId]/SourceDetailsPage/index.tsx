'use client';

import { toast } from 'react-toastify';

import { useSwrWithGraphqlSdk } from '@/lib/graphql/hooks';

import SourceDetailsSourceInfo from './SourceDetailsInfo';
import SourceDetailsSharePanel from './SourceDetailsSharePanel';

export default function SourceDetailsPage({ sourceId }: { sourceId: string }) {
  const { data, isLoading, error, mutate } = useSwrWithGraphqlSdk('GetSource', {
    id: sourceId,
  });
  const source = data?.origin_source_by_pk;

  if (isLoading) return <div>Loading...</div>;

  if (error) toast.error(`Error fetching source: ${error}`);

  if (!source || error) return <div>Error fetching source.</div>;

  return (
    <div className="flex space-x-2 overflow-y-auto">
      {/* Left Container */}
      <div className="flex flex-col flex-grow space-y-2">
        {/* Top Container */}
        <SourceDetailsSourceInfo source={source} />
        {/* Bottom container */}
      </div>
      {/* Right Container */}
      <div className="flex flex-col flex-shrink space-y-2">
        {/* Top Container */}

        {/* Bottom container */}
        <SourceDetailsSharePanel
          source={source}
          didDeleteShare={() => mutate()}
        />
      </div>
    </div>
  );
}
