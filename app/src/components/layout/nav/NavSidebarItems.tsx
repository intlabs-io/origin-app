'use client';

import { useStytchMember } from '@stytch/nextjs/b2b';
import { FolderOpenIcon, ShieldUser } from 'lucide-react';
import Link from 'next/link';
import { useContext } from 'react';

import { isAdmin } from '@/lib/stytch/util';
import { cn } from '@/lib/utils/cn';
import { getRoute } from '@/lib/utils/routes';

import { NavSidebarContext } from './NavSidebar';

function NavSidebarItem({
  icon,
  label,
  href = '#',
  isActive = false,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive: boolean;
}) {
  const { isCollapsed } = useContext(NavSidebarContext);

  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
        'hover:bg-neutral-300 hover:text-neutral-900',
        isActive ? 'bg-neutral-300 text-neutral-900' : 'text-neutral-700',
        isCollapsed && 'justify-center px-2',
      )}
      title={isCollapsed ? label : undefined}
    >
      <div
        className={cn('w-5 h-5 flex items-center justify-center flex-shrink-0')}
      >
        {icon}
      </div>
      {!isCollapsed && <span className="flex-1">{label}</span>}
    </Link>
  );
}

function NavSidebarItemSkeleton() {
  const { isCollapsed } = useContext(NavSidebarContext);

  return (
    <div
      role="status"
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium animate-pulse',
        isCollapsed && 'justify-center px-2',
      )}
      aria-label="Loading admin navigation"
    >
      <div className="w-5 h-5 bg-neutral-300 rounded flex-shrink-0" />
      {!isCollapsed && (
        <div className="h-4 bg-neutral-300 rounded w-16 flex-1" />
      )}
    </div>
  );
}

export function NavSidebarItems({ activeRoute = '' }: { activeRoute: string }) {
  const { member, isInitialized } = useStytchMember();

  return (
    <>
      <NavSidebarItem
        icon={<FolderOpenIcon />}
        label="Sources"
        href={getRoute('source-list')}
        isActive={activeRoute.includes('/sources')}
      />
      {isInitialized ? (
        isAdmin(member) && (
          <NavSidebarItem
            icon={<ShieldUser />}
            label="Admin"
            href={getRoute('admin')}
            isActive={activeRoute.startsWith(getRoute('admin'))}
          />
        )
      ) : (
        <NavSidebarItemSkeleton />
      )}
    </>
  );
}
