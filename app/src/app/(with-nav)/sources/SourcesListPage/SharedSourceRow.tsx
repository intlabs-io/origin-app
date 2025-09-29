'use client';

import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { DownloadIcon, EyeIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { OriginButton } from '@/components/atoms/OriginButton';
import { useGraphqlUser } from '@/lib/graphql/hooks';
import { ShareFragment } from '@/lib/graphql/sdk';
import { cn } from '@/lib/utils/cn';
import { getRoute } from '@/lib/utils/routes';

import { getReasonWhyShared } from './helpers';

export const SharedSourceRow = ({ share }: { share: ShareFragment }) => {
  const router = useRouter();

  const { source, id: snapshotShareId } = share;
  const { user } = useGraphqlUser();

  const whyAmISeeingThis = user
    ? getReasonWhyShared(share, user)
    : 'Unknown. User not loaded.';

  const snapshotsRoute = getRoute('source-list', { snapshotShareId });
  return (
    <tr
      key={source.id}
      className={cn(
        'group relative overflow-hidden rounded',
        'cursor-pointer transition-colors hover:bg-neutral-100',
        '[&_td]:z-100',
      )}
      onClick={() => router.push(snapshotsRoute)}
    >
      <td>
        <EyeIcon className="w-5 h-5 text-neutral-400" />
      </td>
      <td>
        <div className="text-xs">{source.storage_type}</div>
        <div className="text-xs">{source.type?.toLowerCase()}</div>
      </td>

      <td>
        <Link href={snapshotsRoute} className="flex align-center">
          {source.name}
        </Link>
      </td>
      <td>
        <span className="font-extrabold">{source.owner.email}</span>
      </td>
      <td>
        <div className="flex z-100">
          <Popover>
            <PopoverButton className="outline-none data-active:outline-none data-active:text-secondary hover:text-secondary">
              <span className="whitespace-nowrap">Shared to you</span>
            </PopoverButton>
            <PopoverPanel
              anchor="bottom"
              className={cn(
                'flex flex-col', // flex
                'bg-background p-2 overflow-hidden z-10', // basics
                'rounded border border-secondary shadow-lg', // border and shadow
              )}
            >
              {whyAmISeeingThis}
            </PopoverPanel>
          </Popover>
        </div>
      </td>
      <td
        className={cn(
          'whitespace-nowrap flex gap-4 text-neutral items-center',
          'opacity-0 group-hover:opacity-100 transition-opacity',
        )}
      >
        <OriginButton
          buttonStyle="circle"
          href={snapshotsRoute}
          title="Snapshot"
          onClick={(ev) => {
            ev.stopPropagation();
          }}
        >
          <DownloadIcon />
        </OriginButton>
      </td>
    </tr>
  );
};
