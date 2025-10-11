'use client';

import { createContext } from 'react';

import { useIsMobile } from '../useIsMobile';
import { DesktopNavSidebar } from './DesktopNavSidebar';
import { MobileNavSidebar } from './MobileNavSidebar';
import { NavSidebarFooterItems } from './NavSidebarFooterItems';
import { NavSidebarItems } from './NavSidebarItems';

// Create context for sidebar collapsed state
export const NavSidebarContext = createContext<{ isCollapsed?: boolean }>({});

export function NavSidebar({ activeRoute }: { activeRoute: string }) {
  const isMobile = useIsMobile();

  // Mobile header
  if (isMobile) {
    return (
      <MobileNavSidebar
        navItems={<NavSidebarItems activeRoute={activeRoute} />}
        footerItems={<NavSidebarFooterItems />}
      />
    );
  }

  // Desktop sidebar
  return (
    <DesktopNavSidebar
      navItems={<NavSidebarItems activeRoute={activeRoute} />}
      footerItems={<NavSidebarFooterItems />}
    />
  );
}
