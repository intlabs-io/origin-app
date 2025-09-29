'use client';

import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { Check, Edit, MoreHorizontal, Trash2 } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/lib/utils/cn';
import { getRoute } from '@/lib/utils/routes';

// Actions dropdown component
export default function ActionsDropdown({
  policyId,
  needsReview,
}: {
  policyId: string;
  needsReview?: boolean;
}) {
  return (
    <Menu as="div" className="relative">
      <MenuButton className="p-2 hover:bg-neutral-100 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1">
        <MoreHorizontal className="w-4 h-4 text-neutral-600" />
        <span className="sr-only">Actions</span>
      </MenuButton>

      <MenuItems
        anchor="bottom end"
        className="w-40 bg-background border border-neutral-200 rounded-md shadow-lg z-10 focus:outline-none"
      >
        <MenuItem>
          {({ focus }) => (
            <Link
              href={getRoute('admin-policy-management-edit', { id: policyId })}
              className={cn(
                'flex items-center gap-2 px-3 py-2 text-sm text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 w-full',
              )}
            >
              {needsReview ? (
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Review
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Edit className="w-4 h-4" />
                  Edit
                </div>
              )}
            </Link>
          )}
        </MenuItem>
        <MenuItem>
          {({ focus }) => (
            <Link
              href={getRoute('admin-policy-management-delete', {
                id: policyId,
              })}
              className={cn(
                'flex items-center gap-2 px-3 py-2 text-sm text-danger-tint hover:text-danger hover:bg-neutral-100 w-full',
              )}
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </Link>
          )}
        </MenuItem>
      </MenuItems>
    </Menu>
  );
}
