'use client';

import {
  KeyRoundIcon,
  ShareIcon,
  SquarePenIcon,
  TrashIcon,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import { OriginButton } from '@/components/atoms/OriginButton';
import { SourceMinFragment } from '@/lib/graphql/sdk';
import { cn } from '@/lib/utils/cn';
import { getRoute } from '@/lib/utils/routes';

export const OwnerSourceRow = ({
  source,
  didPressDelete,
}: {
  source: SourceMinFragment;
  didPressDelete: () => unknown;
}) => {
  const router = useRouter();

  const detailsRoute = getRoute('source-details', { sourceId: source.id });

  // calculate shares count
  const shareCount = source.shares_aggregate.aggregate?.count;
  const sharePlurality = shareCount === 1 ? '' : 's';
  const shareContent = shareCount ? `${shareCount} share${sharePlurality}` : '';

  return (
    <tr
      key={source.id}
      onClick={() => router.push(detailsRoute)}
      className={cn(
        'group relative overflow-hidden rounded',
        'cursor-pointer transition-colors hover:bg-neutral-100',
      )}
    >
      <td>
        <KeyRoundIcon className="w-5 h-5 text-neutral-400" />
      </td>
      <td className="whitespace-nowrap">
        <div className="text-xs">{source.storage_type}</div>
        <div className="text-xs">{source.type.toLowerCase()}</div>
      </td>
      <td className="w-full">
        <span>{source.name}</span>
      </td>
      <td>
        <span>{source.owner.email}</span>
      </td>
      <td className="whitespace-nowrap">{shareContent}</td>
      <td
        className={cn(
          'whitespace-nowrap flex gap-4 text-neutral items-center',
          'opacity-0 group-hover:opacity-100 transition-opacity',
          'z-10',
        )}
      >
        <OriginButton
          href={getRoute('share-new', { sourceId: source.id })}
          title="Share"
          buttonStyle="circle"
          onClick={(ev) => {
            ev.stopPropagation();
          }}
        >
          <ShareIcon />
        </OriginButton>

        <OriginButton
          buttonStyle="circle"
          href={getRoute('source-edit', { sourceId: source.id })}
          title="Edit"
          onClick={(ev) => {
            ev.stopPropagation();
          }}
        >
          <SquarePenIcon />
        </OriginButton>

        <OriginButton
          buttonStyle="circle"
          onClick={(ev) => {
            ev.stopPropagation();

            didPressDelete();
          }}
          title="Delete"
        >
          <TrashIcon />
        </OriginButton>
      </td>
    </tr>
  );
};
