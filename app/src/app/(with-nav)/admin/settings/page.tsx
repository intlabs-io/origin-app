'use client';

import { AdminPortalOrgSettings } from '@stytch/nextjs/b2b/adminPortal';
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

/*
 * Settings configures and renders the Stytch AdminPortalOrgSettings pre-built UI component
 * This allows users with the requisite permissions to manage their Organization settings.
 *
 * This component accepts style, config, and callbacks props. To learn more about possible options review the documentation at
 * https://stytch.com/docs/b2b/sdks/admin-portal/org-settings
 */

export default function SettingsPage() {
  const { theme } = useTheme();
  return (
    <OriginPanel
      topBar={
        <div className="flex justify-end">
          <Link
            href={getRoute('admin')}
            className="text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <X />
          </Link>
        </div>
      }
    >
      <AdminPortalOrgSettings
        styles={theme === 'dark' ? adminPortalStylesDark : adminPortalStyles}
        config={adminPortalConfig}
      />
    </OriginPanel>
  );
}
