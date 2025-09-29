'use client';

import { OriginButton } from '@/components/atoms/OriginButton';
import OriginPanel from '@/components/atoms/OriginPanel';
import { ShareFragment, SourceFragment } from '@/lib/graphql/sdk';

import SourceDetailsActiveShareRow from './SourceDetailsActiveShareRow';

export default function SourceDetailsSharePanel({
  source,
  didDeleteShare,
}: {
  source: SourceFragment;
  didDeleteShare: (share: ShareFragment) => unknown;
}) {
  const { shares, id: sourceId } = source;

  return (
    <OriginPanel>
      <div className="flex justify-between">
        <p className="text-xl font-bold">Shares</p>

        <OriginButton href={`/sources/${sourceId}/share`}>
          New Share
        </OriginButton>
      </div>
      <span className="text-neutral my-2">Active shares for this source</span>
      <hr />
      {shares?.length ? (
        <div className="overflow-y-auto flex-shrink text-md pb-2 text-neutral">
          {shares.map((share, index: number) => (
            <SourceDetailsActiveShareRow
              share={share}
              key={index}
              source={source}
              didDelete={() => didDeleteShare(share)}
            />
          ))}
        </div>
      ) : (
        <span className="text-neutral">Not shared yet.</span>
      )}
    </OriginPanel>
  );
}
