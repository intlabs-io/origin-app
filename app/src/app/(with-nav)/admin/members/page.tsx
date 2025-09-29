'use client';

import { AdminPortalMemberManagement } from '@stytch/nextjs/b2b/adminPortal';
import { X } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';

import OriginPanel from '@/components/atoms/OriginPanel';
import {
  adminPortalConfig,
  adminPortalStyles,
  adminPortalStylesDark,
} from '@/lib/stytch/config';
import { getRoute } from '@/lib/utils/routes';

export default function MembersPage() {
  const { theme } = useTheme();
  return (
    <OriginPanel
      topBar={
        <div className="flex justify-end">
          <Link
            href={getRoute('admin')}
            className="inline-flex items-center text-neutral-500 hover:text-neutral-900 transition-colors"
            aria-label="Back to Admin"
          >
            <X />
          </Link>
        </div>
      }
    >
      <AdminPortalMemberManagement
        config={adminPortalConfig}
        styles={theme === 'dark' ? adminPortalStylesDark : adminPortalStyles}
      />
    </OriginPanel>
  );
}
