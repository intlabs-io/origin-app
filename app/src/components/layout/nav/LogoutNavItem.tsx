'use client';

import { useStytchB2BClient } from '@stytch/nextjs/b2b';
import { LogOut } from 'lucide-react';
import { useContext } from 'react';

import { cn } from '@/lib/utils/cn';

import { NavSidebarContext } from './NavSidebar';

export function LogoutNavItem() {
  const { isCollapsed } = useContext(NavSidebarContext);
  const stytchClient = useStytchB2BClient();

  const handleLogOut = () => {
    stytchClient.session.revoke().then(() => {
      window.location.href = '/';
    });
  };

  return (
    <button
      onClick={handleLogOut}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors w-full',
        'hover:bg-neutral-300 hover:text-neutral-900',
        'text-neutral-700',
        isCollapsed && 'justify-center px-2',
      )}
      title={isCollapsed ? 'Logout' : undefined}
    >
      <div
        className={cn('w-5 h-5 flex items-center justify-center flex-shrink-0')}
      >
        <LogOut className="w-4 h-4" />
      </div>
      {!isCollapsed && <span className="flex-1 text-left">Logout</span>}
    </button>
  );
}
