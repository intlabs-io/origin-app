'use client';

import { AdminPortalSSO } from '@stytch/nextjs/b2b/adminPortal';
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
 * SSO configures and renders the Stytch AdminPortalSSO pre-built UI component for setting up and managing SAML and OIDC SSO Connections.
 *
 * This component accepts style, config, and callbacks props. To learn more about possible options review the documentation at
 * https://stytch.com/docs/b2b/sdks/admin-portal/sso
 */

export default function SSOPage() {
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
      <AdminPortalSSO
        styles={theme === 'dark' ? adminPortalStylesDark : adminPortalStyles}
        config={adminPortalConfig}
      />
    </OriginPanel>
  );
}
