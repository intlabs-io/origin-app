'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import OriginModal from '@/components/atoms/OriginModal';
import { SourceFragment } from '@/lib/graphql/sdk';
import { useMemoizedSearchParams } from '@/lib/utils/useMemoizedSearchParams';

export default function ImportSettingsModal({
  source,
  open,
  setOpen,
}: {
  source: SourceFragment;
  open: boolean;
  setOpen: (modal: boolean) => void;
}) {
  const pathname = usePathname(); // "/sources/123/settings"
  const queryParams = useMemoizedSearchParams();

  const shares = source.shares;
  return (
    <OriginModal
      open={open}
      setOpen={setOpen}
      titleContent={<span className="text-xl">Import Settings</span>}
      descriptionContent={
        <div className="flex flex-col">
          Select a Share to import your settings from:
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        {shares?.map((share, index) => (
          <Link
            key={`${share.name}-${index}`}
            className="p-2 bg-neutral-100 hover:bg-neutral-200 rounded"
            onClick={() => setOpen(false)}
            href={{
              pathname,
              query: { ...queryParams, prefillShareId: share.id },
            }}
          >
            {share.name || `Share #${share.share_index}`}
          </Link>
        ))}
      </div>
    </OriginModal>
  );
}
