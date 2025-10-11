'use client';

import {
  StytchB2BProvider,
  useStytchB2BClient,
  useStytchMemberSession,
} from '@stytch/nextjs/b2b';
import { createStytchB2BUIClient } from '@stytch/nextjs/b2b/ui';
import { usePathname } from 'next/navigation';
import { ReactNode, useEffect, useRef } from 'react';

// We initialize the Stytch client using our project's public token which can be found in the Stytch dashboard
const stytchClient = createStytchB2BUIClient(
  process.env.NEXT_PUBLIC_STYTCH_PUBLIC_TOKEN || '',
);

const SessionMonitor = () => {
  const { session, isInitialized } = useStytchMemberSession();
  const stytchClient = useStytchB2BClient();
  const pathname = usePathname();
  const wasLoggedInRef = useRef<boolean>(false);
  const hasRedirectedRef = useRef<boolean>(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const extensionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasExtendedSessionRef = useRef<boolean>(false);

  // Session extension threshold in minutes before expiry (default: 5 minutes)
  const SESSION_EXTENSION_THRESHOLD_MINUTES = 5;

  useEffect(() => {
    // Only start monitoring after the session is initialized
    if (!isInitialized) return;

    const hasSession = !!session;

    // Don't monitor on the authenticate page
    if (pathname === '/authenticate') return;

    // Clear any existing extension timeout when session changes
    if (extensionTimeoutRef.current) {
      clearTimeout(extensionTimeoutRef.current);
      extensionTimeoutRef.current = null;
    }

    const extendSession = async () => {
      try {
        if (!session || !stytchClient?.session) return;

        // Use the same duration as seen in UserOrgDropdown
        await stytchClient.session.authenticate({
          session_duration_minutes: 60,
        });

        hasExtendedSessionRef.current = true;
      } catch (error) {
        // If extension fails, let the session expire naturally
        // Error is handled silently to avoid console warnings
      }
    };

    const scheduleSessionExtension = (sessionExpiresAt: Date) => {
      const now = new Date();
      const expiryTime = sessionExpiresAt.getTime();
      const currentTime = now.getTime();
      const timeUntilExpiry = expiryTime - currentTime;

      // Calculate when to extend the session (threshold minutes before expiry)
      const extensionTime =
        timeUntilExpiry - SESSION_EXTENSION_THRESHOLD_MINUTES * 60 * 1000;

      // Only schedule if we have enough time before expiry and haven't already extended
      if (extensionTime > 0 && !hasExtendedSessionRef.current) {
        extensionTimeoutRef.current = setTimeout(() => {
          extendSession();
        }, extensionTime);
      }
    };

    // Track if the user was previously logged in
    if (hasSession && !wasLoggedInRef.current) {
      wasLoggedInRef.current = true;
      hasRedirectedRef.current = false; // Reset redirect flag when session is restored
      hasExtendedSessionRef.current = false; // Reset extension flag for new session
    }

    // Schedule session extension if we have an active session
    if (hasSession && session?.expires_at) {
      const expiresAt = new Date(session.expires_at);
      scheduleSessionExtension(expiresAt);
    }

    // If user was logged in but now has no session, redirect to login
    if (wasLoggedInRef.current && !hasSession && !hasRedirectedRef.current) {
      hasRedirectedRef.current = true; // Prevent multiple redirects

      // Add a small delay to prevent race conditions with other authentication logic
      timeoutRef.current = setTimeout(() => {
        // Use window.location for a hard redirect to ensure clean state
        window.location.href = '/';
      }, 100);
    }
  }, [session, isInitialized, pathname, stytchClient]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (extensionTimeoutRef.current) {
        clearTimeout(extensionTimeoutRef.current);
      }
    };
  }, []);

  // This component doesn't render anything visible
  return null;
};

const StytchProvider = ({ children }: { children: ReactNode }) => {
  return (
    <StytchB2BProvider stytch={stytchClient}>
      <SessionMonitor />
      {children}
    </StytchB2BProvider>
  );
};

export default StytchProvider;
