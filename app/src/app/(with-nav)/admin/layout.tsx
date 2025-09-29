'use server';

import { cookies } from 'next/headers';
import { unauthorized } from 'next/navigation';

import getStytchClient from '@/lib/stytch/client';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const client = getStytchClient();

  const sessionJwt = cookieStore.get('stytch_session_jwt');
  if (!sessionJwt) {
    unauthorized();
  }

  try {
    const session = await client.sessions.authenticate({
      session_jwt: sessionJwt.value,
    });
    if (!session.member.is_admin) {
      unauthorized();
    }
  } catch (error) {
    console.error(error);
    unauthorized();
  }
  return <>{children}</>;
}
