'use client';

import { useStytchB2BClient, useStytchMember } from '@stytch/nextjs/b2b';
import { useEffect, useMemo, useState } from 'react';

import { useGraphqlUser } from '@/lib/graphql/hooks';
import { useStytchJwt } from '@/lib/stytch/useStytchJwt';

function formatTimeExpiresIn(ms: number | undefined) {
  if (ms === undefined || ms <= 0) return 'Expired';

  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secondsLeft = totalSeconds % 60;

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0 || days > 0) parts.push(`${hours}h`);
  if (minutes > 0 || hours > 0 || days > 0) parts.push(`${minutes}m`);
  parts.push(`${secondsLeft}s`);

  return parts.join(' ');
}

export default function StytchTestPage() {
  const { member, isInitialized } = useStytchMember();
  const { session: sessionClient } = useStytchB2BClient();
  const [seconds, setSeconds] = useState(0);
  const { user } = useGraphqlUser();
  const session = useMemo(() => {
    if (!isInitialized || !sessionClient) return null;
    return sessionClient.getSync();
  }, [isInitialized, sessionClient]);
  const sessionJwt = useStytchJwt();

  // Timer effect
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const sessionExpiresIn = useMemo(() => {
    if (!session || !seconds) return null;
    const ms = new Date(session.expires_at).getTime() - Date.now();
    return formatTimeExpiresIn(ms);
  }, [session, seconds]);

  // Decode the JWT in sessionTokens.session_jwt
  // This is a simple client-side decode (no verification)
  const decodedSessionJwt = useMemo(() => {
    if (!sessionJwt) return null;
    try {
      const base64Url = sessionJwt.split('.')[1];
      if (!base64Url) return null;
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        [...atob(base64)]
          .map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
          })
          .join(''),
      );
      return {
        text: JSON.stringify(JSON.parse(jsonPayload), null, 2),
        expires_at: new Date(JSON.parse(jsonPayload).exp * 1000),
      };
    } catch (e) {
      return {
        text: `Failed to decode JWT: ${e}`,
      };
    }
  }, [sessionJwt]);

  const sessionJwtExpiressessIn = useMemo(() => {
    if (!decodedSessionJwt?.expires_at || !seconds) return null;
    const ms = decodedSessionJwt.expires_at.getTime() - Date.now();
    return formatTimeExpiresIn(ms);
  }, [decodedSessionJwt, seconds]);

  if (!isInitialized) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Stytch Data</h1>
      <div>
        <h2 className="text-lg font-bold mt-4">Member</h2>
        <p className="text-sm">
          <span className="font-bold">ID:</span> {member?.member_id}
        </p>
        <p className="text-sm">
          <span className="font-bold">Organization ID:</span>{' '}
          {member?.organization_id}
        </p>
        <p className="text-sm">
          <span className="font-bold">Name:</span> {member?.name}
        </p>
        <p className="text-sm">
          <span className="font-bold">Email:</span> {member?.email_address}
        </p>
      </div>
      <h2 className="text-lg font-bold mt-4">Session</h2>
      <div>
        <p className="text-sm">
          <span className="font-bold">ID:</span> {session?.member_session_id}
        </p>
        <p className="text-sm">
          <span className="font-bold">Started At:</span> {session?.started_at}
        </p>
        <p className="text-sm">
          <span className="font-bold">Expires At:</span> {session?.expires_at}
        </p>
        <p className="text-sm">
          <span className="font-bold">Expires In:</span> {sessionExpiresIn}
        </p>
        <p className="text-sm">
          <span className="font-bold">Roles:</span> {session?.roles.join(', ')}
        </p>
        <div className="text-smw-full overflow-x-auto bg-neutral-200 border border-neutral-300 p-2 rounded-md">
          <code className="text-xs whitespace-pre-wrap">
            {JSON.stringify(session?.custom_claims, null, 2)}
          </code>
        </div>
        <p className="text-sm">
          <span className="font-bold">Session JWT:</span>
        </p>
        <div className="w-full overflow-x-auto bg-neutral-200 border border-neutral-300 p-2 rounded-md">
          <code className="text-xs whitespace-pre-wrap">
            {JSON.stringify(sessionJwt, null, 2)}
          </code>
        </div>
        <p className="text-sm">
          <span className="font-bold">Decoded Session JWT:</span>
        </p>
        <p className="text-sm">
          <span className="font-bold">Expires In:</span>{' '}
          {sessionJwtExpiressessIn}
        </p>
        <div className="w-full overflow-x-auto bg-neutral-200 border border-neutral-300 p-2 rounded-md">
          <code className="text-xs whitespace-pre-wrap">
            {decodedSessionJwt?.text}
          </code>
        </div>
      </div>
      <h2 className="text-lg font-bold mt-4">Hasura Data</h2>
      <div>
        <h3 className="text-md font-bold">User</h3>
        <p className="text-sm">
          <span className="font-bold">ID:</span> {user?.id}
        </p>
        <p className="text-sm">
          <span className="font-bold">Name:</span> {user?.name}
        </p>
        <p className="text-sm">
          <span className="font-bold">Email:</span> {user?.email}
        </p>
        <p className="text-sm">
          <span className="font-bold">Groups:</span>{' '}
          {user?.user__groups.map(({ group }) => group.name).join(', ')}
        </p>
        <p className="text-sm">
          <span className="font-bold">Roles:</span>{' '}
          {user?.user__roles.map(({ role }) => role.name).join(', ')}
        </p>
        <p className="text-sm">
          <span className="font-bold">Shares:</span>{' '}
          {user?.user__shares_aggregate.aggregate?.count}
        </p>
      </div>
    </div>
  );
}
