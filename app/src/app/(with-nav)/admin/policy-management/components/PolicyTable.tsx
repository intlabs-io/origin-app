'use client';

import { Check } from 'lucide-react';
import Link from 'next/link';

import { OriginTable } from '@/components/atoms/OriginTable';
import { useGraphqlSubscription } from '@/lib/graphql/websocket';
import { getRoute } from '@/lib/utils/routes';

import { PolicyStatus } from '../types';
import ActionsDropdown from './ActionDropdown';

export default function PolicyTable() {
  // Subscribe to policy changes for real-time updates
  const { data } = useGraphqlSubscription('PolicySubscription', {});

  if (data?.origin_policy?.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-sm text-neutral-500">No policies found</p>
      </div>
    );
  } else {
    return (
      <OriginTable
        headers={[
          { element: 'Type', id: 'type' },
          { element: 'Name', id: 'name' },
          { element: 'Status', id: 'status' },
          { element: '', id: '' },
        ]}
        rows={
          data?.origin_policy?.map((row, index) => (
            <tr key={index}>
              <td>{row.type}</td>
              <td>{row.name}</td>
              <td>
                <div className="flex items-center w-[88px]">
                  {row.status === PolicyStatus.Pending && (
                    <div className="flex items-center justify-center gap-1 bg-secondary-tint dark:bg-secondary hover:bg-secondary-tint/80 dark:hover:bg-secondary/80 opacity-70 text-foreground p-2 rounded-md text-xs whitespace-nowrap w-[88px]">
                      Processing...
                    </div>
                  )}
                  {row.status === PolicyStatus.DoneError && (
                    <Link
                      href={getRoute('admin-policy-management-edit', {
                        id: row.id,
                      })}
                    >
                      <div className="flex items-center justify-center gap-1 bg-danger-tint dark:bg-danger hover:bg-danger-tint/80 dark:hover:bg-danger/80 opacity-70 text-foreground p-2 rounded-md text-xs whitespace-nowrap w-[88px]">
                        Error
                      </div>
                    </Link>
                  )}
                  {row.status === PolicyStatus.DoneSuccess && (
                    <Link
                      href={getRoute('admin-policy-management-edit', {
                        id: row.id,
                      })}
                    >
                      <div className="flex items-center justify-center gap-1 bg-success-tint dark:bg-success hover:bg-success-tint/80 dark:hover:bg-success/80 opacity-70 text-foreground p-2 rounded-md text-xs whitespace-nowrap w-[88px]">
                        Review Now
                      </div>
                    </Link>
                  )}
                  {row.status === PolicyStatus.Reviewed && (
                    <Link
                      href={getRoute('admin-policy-management-edit', {
                        id: row.id,
                      })}
                    >
                      <div className="flex items-center justify-center gap-1 text-foreground p-2 rounded-md text-xs whitespace-nowrap w-[88px]">
                        <Check className="h-4 w-4" /> Reviewed
                      </div>
                    </Link>
                  )}
                </div>
              </td>
              <td>
                <div className="flex items-center justify-center">
                  <ActionsDropdown
                    policyId={row.id}
                    needsReview={row.status === PolicyStatus.DoneSuccess}
                  />
                </div>
              </td>
            </tr>
          )) ?? []
        }
        isLoading={!data?.origin_policy}
      />
    );
  }
}
