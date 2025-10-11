'use client';

import { usePathname } from 'next/navigation';

import { NavSidebar } from '@/components/layout/nav/NavSidebar';
import { useIsMobile } from '@/components/layout/useIsMobile';
import { cn } from '@/lib/utils/cn';

export default function WithNavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Desktop: NavSidebar is a regular sidebar */}
      {/* Mobile: NavSidebar renders a fixed header and slide-out menu */}
      <NavSidebar activeRoute={pathname} />
      {/* Main content - add top padding on mobile for fixed header */}
      <main
        className={cn(
          'relative flex w-full flex-1 flex-col overflow-auto p-4 z-0 bg-neutral-100',
          isMobile && 'pt-16',
        )}
      >
        {children}
      </main>
    </div>
  );
}
