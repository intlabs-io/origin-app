'use client';

import { useStytchMemberSession } from '@stytch/nextjs/b2b';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { Login } from '@/components/auth/Login';

export default function AuthenticatePage() {
  const { session, isInitialized } = useStytchMemberSession();
  const router = useRouter();

  const alreadyLoggedInRef = useRef<boolean | undefined>(undefined);
  const hasSession = !!session;
  useEffect(() => {
    if (isInitialized && alreadyLoggedInRef.current === undefined) {
      alreadyLoggedInRef.current = hasSession;

      if (hasSession) {
        // The user was already logged in, so we can redirect them immediately
        router.replace('/');
      }
    }
  }, [isInitialized, hasSession, router]);

  return <Login />;
}
