'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

import Logo from '../Logo';
import { useLayoutSettings } from '../useLayoutSettings';
import { NavSidebarContext } from './NavSidebar';

export function DesktopNavSidebar({
  navItems,
  footerItems,
}: {
  navItems: React.ReactNode;
  footerItems: React.ReactNode;
}) {
  const {
    sidebarCollapsed: isCollapsed,
    toggleSidebarCollapsed,
    isLoaded,
  } = useLayoutSettings();
  return (
    <aside
      className={cn(
        'h-screen bg-neutral-200 border-r border-neutral-500 flex flex-col relative',
        isCollapsed ? 'w-16 overflow-visible' : 'w-60',
        // Smooth transition only after initial load to prevent flicker
        isLoaded && 'transition-all duration-300 ease-in-out',
      )}
    >
      {/* Logo Section with collapse button */}
      <div className={cn('h-16 shrink-0 relative', isCollapsed && 'mb-6')}>
        <div
          className={cn(
            'h-full flex items-center',
            isCollapsed ? 'px-3 justify-center' : 'px-5.5',
          )}
        >
          <Logo
            color="black"
            variant={isCollapsed ? 'logo' : 'logoName'}
            className={cn('dark:invert', isCollapsed ? 'h-8 w-8' : 'h-10')}
          />
        </div>
        <button
          onClick={toggleSidebarCollapsed}
          className={cn(
            'absolute p-1.5 right-4 hover:bg-neutral-300 rounded-lg transition-colors',
            isCollapsed ? 'top-20 -translate-y-4' : 'top-1/2 -translate-y-1/2 ',
          )}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <NavSidebarContext.Provider value={{ isCollapsed }}>
        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">{navItems}</nav>

        {/* User/Org Dropdown and Logout */}
        <div
          className={cn(
            'p-4 space-y-1 border-t border-neutral-500',
            isCollapsed && 'px-3 overflow-visible',
          )}
        >
          {footerItems}
        </div>
      </NavSidebarContext.Provider>
    </aside>
  );
}
