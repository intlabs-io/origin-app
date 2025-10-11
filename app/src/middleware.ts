import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

import getStytchClient from '@/lib/stytch/client';

export default async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Allow public API routes to bypass authentication
  if (pathname.startsWith('/api/public/')) {
    return NextResponse.next();
  }

  function unauthorizedOrRedirect() {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.redirect(new URL('/authenticate', req.nextUrl));
  }

  const sessionJwt = (await cookies()).get('stytch_session_jwt')?.value;
  // If no session is present, redirect to authentication flow.
  if (!sessionJwt) return unauthorizedOrRedirect();

  const stytchClient = getStytchClient();

  // authenticateJwt() will attempt to authenticate the Stytch JWT locally first, then, if that fails for any reason, will hit the Stytch API as a fallback.
  try {
    await stytchClient.sessions.authenticateJwt({
      session_jwt: sessionJwt,
    });
  } catch {
    // If the session is not valid, redirect to authentication flow.
    return unauthorizedOrRedirect();
  }
}

// Routes that do not require authentication checks.
export const config = {
  matcher: ['/((?!authenticate|_next/static|_next/image|.*\\.png$).*)'],
};
