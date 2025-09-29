'use client';

/* eslint-disable sonarjs/no-nested-conditional */
import {
  useStytchB2BClient,
  useStytchMember,
  useStytchOrganization,
} from '@stytch/nextjs/b2b';
import { Building2, ChevronDown, Moon, Sun, User } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useContext, useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils/cn';
import { useMounted } from '@/lib/utils/useMounted';

import { NavSidebarContext } from './NavSidebar';

function UserOrgDropdownSkeleton() {
  return (
    <div
      role="status"
      className="flex items-center gap-3 rounded-lg px-3 py-3 w-full animate-pulse"
    >
      <div className="flex-1">
        {/* User row skeleton */}
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-neutral-300 rounded" />
          <div className="h-4 bg-neutral-300 rounded w-24" />
        </div>
        {/* Organization row skeleton */}
        <div className="flex items-center gap-2 mt-1">
          <div className="w-3 h-3 bg-neutral-300 rounded" />
          <div className="h-3 bg-neutral-300 rounded w-32" />
        </div>
      </div>
      {/* Chevron skeleton */}
      <div className="w-4 h-4 bg-neutral-300 rounded" />
    </div>
  );
}

export function UserOrgDropdown() {
  const { isCollapsed } = useContext(NavSidebarContext);
  const stytchClient = useStytchB2BClient();
  const { member, isInitialized: memberInitialized } = useStytchMember();
  const { organization } = useStytchOrganization();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();
  const [isOpen, setIsOpen] = useState(false);
  const [organizations, setOrganizations] = useState<
    Array<{
      organization: {
        organization_id: string;
        organization_name: string;
      };
    }>
  >([]);
  const [organizationsLoading, setOrganizationsLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Determine the effective theme
  const effectiveTheme = resolvedTheme || theme;
  const isLight = effectiveTheme === 'light';

  // Get current member info
  const currentOrg = organization;
  const memberEmail = member?.email_address;
  const memberName = member?.name || memberEmail?.split('@')[0];

  useEffect(() => {
    // Fetch available organizations for the member
    const fetchOrganizations = async () => {
      if (member?.member_id && memberInitialized) {
        setOrganizationsLoading(true);
        try {
          // Get organizations the member belongs to
          const orgs = await stytchClient.discovery.organizations.list();
          setOrganizations(orgs.discovered_organizations || []);
        } catch (error) {
          console.error('Failed to fetch organizations:', error);
        } finally {
          setOrganizationsLoading(false);
        }
      }
    };

    fetchOrganizations();
  }, [member, memberInitialized, stytchClient]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSwitchOrganization = async (organizationId: string) => {
    try {
      // Exchange session for new organization
      await stytchClient.session.exchange({
        organization_id: organizationId,
        session_duration_minutes: 60,
      });

      // Refresh the page to reload with new organization context
      window.location.reload();
    } catch (error) {
      console.error('Failed to switch organization:', error);
    }
  };

  // Show skeleton while data is loading
  if (!memberInitialized || !mounted) {
    return <UserOrgDropdownSkeleton />;
  }

  // If initialized but no member, return null (user not logged in)
  if (!member) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors w-full',
          'hover:bg-neutral-300 hover:text-neutral-900',
          'text-neutral-700',
          isOpen && 'bg-neutral-300 text-neutral-900',
          isCollapsed && 'justify-center px-2',
        )}
        title={
          isCollapsed
            ? `${memberName} - ${currentOrg?.organization_name || 'No Organization'}`
            : undefined
        }
      >
        {isCollapsed ? (
          <User className="w-5 h-5" />
        ) : (
          <>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span className="font-medium">{memberName}</span>
              </div>
              {currentOrg && (
                <div className="flex items-center gap-2 mt-1 text-xs text-neutral-600">
                  <Building2 className="w-3 h-3" />
                  <span>{currentOrg.organization_name}</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <ChevronDown
                className={cn(
                  'w-4 h-4 transition-transform',
                  isOpen && 'rotate-180',
                )}
              />
            </div>
          </>
        )}
      </button>

      {isOpen && (
        <div
          className={cn(
            'absolute bg-background border border-neutral-300 rounded-lg shadow-lg overflow-hidden z-50',
            isCollapsed
              ? 'bottom-0 left-full ml-2 w-72' // Side popover for collapsed state
              : 'bottom-full left-0 w-full mb-2', // Bottom popover for expanded state
          )}
        >
          {/* User info section */}
          <div className="px-4 py-3 border-b border-neutral-200">
            <div className="text-sm font-medium text-neutral-900">
              {memberName}
            </div>
            <div className="text-xs text-neutral-600">{memberEmail}</div>
          </div>

          {/* Theme section */}
          <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between">
            <div className="text-xs font-medium text-neutral-500 uppercase mb-2 pt-2">
              Theme
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setTheme('light')}
                className={cn(
                  'inline-flex items-center justify-center rounded-md p-1 transition-colors',
                  isLight
                    ? 'text-yellow-500 bg-neutral-200'
                    : 'text-neutral-400 hover:text-yellow-500 hover:bg-neutral-100',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400',
                )}
                title="Light theme"
                aria-label="Switch to light theme"
                type="button"
              >
                <Sun className="w-4 h-4" />
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={cn(
                  'inline-flex items-center justify-center rounded-md p-1 transition-colors',
                  !isLight
                    ? 'text-purple-500 bg-neutral-200'
                    : 'text-neutral-400 hover:text-purple-500 hover:bg-neutral-100',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400',
                )}
                title="Dark theme"
                aria-label="Switch to dark theme"
                type="button"
              >
                <Moon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Organizations list */}
          {organizationsLoading ? (
            <div className="py-1">
              <div className="px-4 py-2 text-xs font-medium text-neutral-500 uppercase">
                Organizations
              </div>
              <div className="px-4 py-2 animate-pulse">
                <div className="h-4 bg-neutral-300 rounded w-32 mb-2" />
                <div className="h-4 bg-neutral-300 rounded w-28" />
              </div>
            </div>
          ) : organizations.length > 0 ? (
            <div className="py-1">
              <div className="px-4 py-2 text-xs font-medium text-neutral-500 uppercase">
                Organizations
              </div>
              {organizations.map((org) => (
                <button
                  key={org.organization.organization_id}
                  onClick={() =>
                    handleSwitchOrganization(org.organization.organization_id)
                  }
                  className={cn(
                    'w-full px-4 py-2 text-sm text-left hover:bg-neutral-100 flex items-center gap-2',
                    'text-neutral-900',
                    currentOrg?.organization_id ===
                      org.organization.organization_id &&
                      'bg-neutral-100 font-medium',
                  )}
                >
                  <Building2 className="w-4 h-4" />
                  <span>{org.organization.organization_name}</span>
                  {currentOrg?.organization_id ===
                    org.organization.organization_id && (
                    <span className="ml-auto text-xs text-neutral-500">
                      Current
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
