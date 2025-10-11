'use client';

import { format } from 'date-fns';
import { SquarePenIcon } from 'lucide-react';

import { OriginButton } from '@/components/atoms/OriginButton';
import OriginPanel from '@/components/atoms/OriginPanel';
import { SourceFragment } from '@/lib/graphql/sdk';
import { getRoute } from '@/lib/utils/routes';

import { Tooltip } from './SourceDetailsTooltip';

function formatFileSize(size: number) {
  if (size === 0) return 'N/A';
  const i = Math.floor(Math.log(size) / Math.log(1024));
  const sizes = ['bytes', 'KB', 'MB', 'GB'];
  return `${(size / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

export default function SourceDetailsInfo({
  source,
}: {
  source: SourceFragment;
}) {
  const DATE_FORMAT = 'MMM dd, yyyy';

  const details = [
    {
      label: 'Type',
      value: source?.type,
    },
    {
      label: 'Storage',
      value: source?.storage_type,
    },
    {
      label: 'Size',
      value: formatFileSize(source?.size || 0),
      toolTipMessage: 'Size of the latest access of the source',
    },
    {
      label: 'Owner',
      value: <span className="font-bold">{source.owner.email}</span>,
    },
    {
      label: 'Created',
      value: format(new Date(source.created_at), DATE_FORMAT),
    },
    {
      label: 'Modified',
      value: format(new Date(source.updated_at), DATE_FORMAT),
      toolTipMessage:
        'The last date we noticed the content of the source change (this may have been changed more recently)',
    },
  ];

  return (
    <OriginPanel
      className="flex flex-col p-4 bg-background rounded shadow"
      topBar={
        <div className="flex justify-between items-center">
          <p className="text-xl font-bold">{source?.name}</p>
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
        </div>
      }
    >
      <p className="text-neutral mb-2">
        {source?.description || 'No description'}
      </p>
      <hr className="my-2" />
      <div className="flex justify-between">
        {details.map((detail, index) => (
          <div key={index} className="flex-row">
            <div className="flex font-extrabold text-foreground">
              {detail.label}{' '}
              {detail?.toolTipMessage && (
                <Tooltip text={detail.toolTipMessage} />
              )}
            </div>
            <div className="text-neutral">{detail.value}</div>
          </div>
        ))}
      </div>
    </OriginPanel>
  );
}
