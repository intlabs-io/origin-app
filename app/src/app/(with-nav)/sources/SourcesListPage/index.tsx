'use client';

import {
  ArchiveRestoreIcon,
  DatabaseIcon,
  FileUpIcon,
  GlobeIcon,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import OriginPanel from '@/components/atoms/OriginPanel';
import {
  OriginSelect,
  OriginSelectItem,
} from '@/components/atoms/OriginSelect';
import {
  OriginTable,
  OriginTableSortSettings,
} from '@/components/atoms/OriginTable';
import { useGraphqlUser, useSwrWithGraphqlSdk } from '@/lib/graphql/hooks';
import { ShareFragment, SourceMinFragment } from '@/lib/graphql/sdk';
import { getRoute } from '@/lib/utils/routes';
import { useMemoizedSearchParam } from '@/lib/utils/useMemoizedSearchParams';
import { StorageType } from '@/types';

import DeleteSourceModal from './DeleteSourceModal';
import { OwnerSourceRow } from './OwnerSourceRow';
import { SharedSourceRow } from './SharedSourceRow';
import SnapshotsModal from './SnapshotsModal';
import SourceFilters from './SourceFilters';

export const ETHANS_UUID = '32266e82-bc74-446d-befd-63cd36b9667b';

export default function SourcesListPage() {
  const snapshotShareId = useMemoizedSearchParam('snapshotShareId');

  const { user } = useGraphqlUser();
  const {
    data: sourceQueryResult,
    isLoading,
    mutate: reloadSources,
  } = useSwrWithGraphqlSdk('GetSources', {});

  const { data: sharesToMeResult } = useSwrWithGraphqlSdk(
    'GetSharesForUser',
    user && { userId: user.id },
  );

  const sources = sourceQueryResult?.origin_source;
  const sharesToMe: ShareFragment[] | undefined =
    sharesToMeResult?.origin_share;
  const [sortSettings, setSortSettings] =
    useState<OriginTableSortSettings | null>(null);

  const [sourceToDelete, setSourceToDelete] = useState<
    SourceMinFragment | undefined
  >(undefined);

  const [filteredSources, setFilteredSources] = useState<
    SourceMinFragment[] | undefined
  >([]);

  const rows = [...(filteredSources || []), ...(sharesToMe || [])]
    .sort(
      (
        a: SourceMinFragment | ShareFragment,
        b: SourceMinFragment | ShareFragment,
      ) => {
        let aVal: number | string = 0;
        let bVal: number | string = 0;
        if (sortSettings?.headerId === 'Name') {
          aVal = a.__typename === 'origin_source' ? a.name : a.source.name;
          bVal = b.__typename === 'origin_source' ? b.name : b.source.name;
        } else if (sortSettings?.headerId === 'Owner') {
          aVal =
            a.__typename === 'origin_source'
              ? a.owner.email
              : a.source.owner.email;
          bVal =
            b.__typename === 'origin_source'
              ? b.owner.email
              : b.source.owner.email;
        } else if (sortSettings?.headerId === 'Type') {
          aVal = a.__typename === 'origin_source' ? a.type : a.source.type;
          bVal = b.__typename === 'origin_source' ? b.type : b.source.type;
        } else return 0;

        return sortSettings?.direction === 'desc'
          ? bVal.toString().localeCompare(aVal.toString()) // descending
          : aVal.toString().localeCompare(bVal.toString()); // ascending
      },
    )
    .map((sourceOrShare: SourceMinFragment | ShareFragment) =>
      sourceOrShare.__typename === 'origin_source' ? (
        <OwnerSourceRow
          key={sourceOrShare.id}
          source={sourceOrShare}
          didPressDelete={() => setSourceToDelete(sourceOrShare)}
        />
      ) : (
        <SharedSourceRow key={sourceOrShare.id} share={sourceOrShare} />
      ),
    );

  return (
    <div className="SourceListPage flex flex-column flex-grow">
      <OriginPanel className="w-full">
        <div className="flex justify-between mb-2">
          <NewSourceLinkDropdown />
          <SourceFilters
            sources={sources || []}
            didFilterSources={(newFilteredSources) => {
              // stop infinite loop, max-depth exceeded warning
              if (
                JSON.stringify(newFilteredSources) !==
                JSON.stringify(filteredSources)
              ) {
                setFilteredSources(newFilteredSources);
              }
            }}
          />
        </div>
        {rows?.length ? (
          <OriginTable
            isLoading={isLoading}
            headers={[
              { id: 'Access' },
              { id: 'Type', sortable: true },
              { id: 'Name', sortable: true },
              { id: 'Owner', sortable: true },
              { id: 'Shares' },
              { id: 'Actions' },
            ]}
            rows={rows}
            sortState={{ sortSettings, setSortSettings }}
          />
        ) : (
          <span>Empty space. Start by creating a New Source</span>
        )}
        <DeleteSourceModal
          sourceToDelete={sourceToDelete}
          setSourceToDelete={setSourceToDelete}
          didDeleteSource={reloadSources}
        />
      </OriginPanel>
      <SnapshotsModal shareId={snapshotShareId || undefined} />
    </div>
  );
}

const getContentForStorageType = (storageType: StorageType) => {
  switch (storageType) {
    case StorageType.FILE:
      return (
        <>
          <FileUpIcon className="w-4 h-4 mr-1" /> Upload File
        </>
      );
    case StorageType.S3:
      return (
        <>
          <ArchiveRestoreIcon className="w-4 h-4 mr-1" /> AWS S3
        </>
      );
    case StorageType.REST:
      return (
        <>
          <GlobeIcon className="w-4 h-4 mr-1" /> REST API
        </>
      );
    case StorageType.RDB:
      return (
        <>
          <DatabaseIcon className="w-4 h-4 mr-1" /> Database
        </>
      );
    default:
      return 'Unknown Source Type';
  }
};

const NewSourceLinkDropdown = () => {
  const getDropdownItem = (
    storageType: StorageType,
  ): OriginSelectItem<StorageType> => ({
    id: storageType,
    value: storageType,
    content: getContentForStorageType(storageType),
    listboxOptionClassName: 'p-0', // remove padding from listbox option
    contentGenerator: (item) => (
      <Link
        href={getRoute('source-new', { storageType: item.value })}
        className="flex flex-grow  items-center p-2 text-sm" // add padding back here
      >
        {item.content}
      </Link>
    ),
  });
  return (
    <OriginSelect
      buttonContentGenerator={() => <span>Add New Source</span>}
      buttonClassName="bg-primary text-white hover:bg-primary-hover focus:bg-primary-hover"
      items={[
        StorageType.FILE,
        StorageType.S3,
        StorageType.REST,
        StorageType.RDB,
      ].map(getDropdownItem)}
      selectedItem={undefined}
      setSelectedItem={() => undefined} // not used, handled by <Link>
    />
  );
};
