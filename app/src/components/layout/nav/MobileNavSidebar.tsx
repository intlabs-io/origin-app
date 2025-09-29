'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils/cn';

import Logo from '../Logo';

export function MobileNavSidebar({
  navItems,
  footerItems,
}: {
  navItems: React.ReactNode;
  footerItems: React.ReactNode;
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobileOpen) {
        const sidebar = document.getElementById('nav-sidebar');
        const hamburger = document.getElementById('hamburger-menu');
        if (
          sidebar &&
          !sidebar.contains(event.target as Node) &&
          hamburger &&
          !hamburger.contains(event.target as Node)
        ) {
          setIsMobileOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileOpen]);

  return (
    <>
      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-neutral-200 border-b border-neutral-500 flex items-center justify-between px-4 z-50">
        <button
          id="hamburger-menu"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 hover:bg-neutral-300 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Logo color="black" variant="logo" className="h-10 dark:invert" />
      </header>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        id="nav-sidebar"
        className={cn(
          'fixed top-0 left-0 h-full w-64 bg-neutral-200 border-r border-neutral-500 flex flex-col z-50 transition-transform duration-300 ease-in-out',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        {/* Close button in sidebar */}
        <div className="h-16 shrink-0 px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => setIsMobileOpen(false)}
            className="p-2 hover:bg-neutral-300 rounded-lg transition-colors md:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav
          className="flex-1 p-4 space-y-1 overflow-y-auto"
          onClick={() => setIsMobileOpen(false)}
        >
          {navItems}
        </nav>

        {/* User/Org Dropdown and Logout */}
        <div className="p-4 space-y-1 border-t border-neutral-500">
          {footerItems}
        </div>
      </aside>
    </>
  );
}
