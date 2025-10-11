import { SortAscIcon, SortDescIcon } from 'lucide-react';
import React from 'react';

import { cn } from '@/lib/utils/cn';

export interface OriginTableHeader {
  id: string;
  element?: React.ReactNode;
  sortable?: boolean;
}

export interface OriginTableSortSettings {
  headerId: string;
  direction: 'asc' | 'desc';
}

export interface OriginTableProps {
  headers: Array<OriginTableHeader>;
  rows: React.ReactNode[];
  isLoading: boolean;
  tableClassName?: string;
  sortState?: {
    sortSettings: OriginTableSortSettings | null;
    setSortSettings: (
      newSortSettings: OriginTableSortSettings | null,
    ) => unknown;
  };
}

export const OriginTable = ({
  headers,
  rows,
  isLoading,
  sortState,
  tableClassName = '',
}: OriginTableProps) => {
  return (
    <div className="OriginTable flex flex-col flex-shrink overflow-y-auto">
      <table
        className={cn(
          'w-full table-auto border-collapse text-left text-sm',
          '[&_td]:p-2', // default cell styles
          `${tableClassName}`,
        )}
      >
        <thead className="sticky top-0 z-10">
          <tr>
            {headers.map((header, index) => {
              const headerContent = header.element ? (
                header.element
              ) : (
                <span className="p-1">{header.id}</span>
              );
              const sortIcon =
                header.sortable &&
                sortState?.sortSettings?.headerId === header.id &&
                (sortState.sortSettings.direction === 'asc' ? (
                  <SortAscIcon className="w-5 h-5" />
                ) : (
                  <SortDescIcon className="w-5 h-5" />
                ));

              return (
                <th
                  key={index}
                  className={cn('text-md relative py-2 bg-background')}
                  onClick={() => {
                    if (!header.sortable) return; // do nothing

                    if (!sortState)
                      throw new Error('sortState is required to sort columns');

                    const {
                      sortSettings: currentSort,
                      setSortSettings: setCurrentSort,
                    } = sortState;

                    if (currentSort?.headerId === header.id) {
                      // already sorted by header, reverse direction
                      setCurrentSort({
                        ...currentSort,
                        direction:
                          currentSort.direction === 'asc' ? 'desc' : 'asc',
                      });
                    } else {
                      // currently sorted by different header
                      // change header id and set to default direction
                      setCurrentSort({ headerId: header.id, direction: 'asc' });
                    }
                  }}
                >
                  <div className="flex items-center">
                    {headerContent}
                    {sortIcon}
                  </div>

                  <div className="absolute top-0 right-0 left-0 bottom-0 border-b"></div>
                </th>
              );
            })}
          </tr>
        </thead>
        {!isLoading && <tbody>{rows}</tbody>}
      </table>
      {isLoading && <TableSkeleton />}
    </div>
  );
};

function TableSkeleton() {
  return (
    <div
      role="status"
      className="animate-pulse transition-opacity duration-150 opacity-0"
    >
      <div className="h-8 bg-neutral-300 rounded-lg my-4" />
      <div className="h-8 bg-neutral-300 rounded-lg my-4" />
      <div className="h-8 bg-neutral-300 rounded-lg my-4" />
    </div>
  );
}
