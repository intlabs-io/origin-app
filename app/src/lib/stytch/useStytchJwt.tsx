'use client';

import { useStytchB2BClient, useStytchMember } from '@stytch/nextjs/b2b';
import { useEffect, useMemo, useState } from 'react';

function jwtDecode(jwt: string) {
  try {
    const base64Url = jwt.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      [...atob(base64)]
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join(''),
    );
    return JSON.parse(jsonPayload);
  } catch {
    //TODO: log this error in sentry
    return null;
  }
}
/* eslint-disable react-hooks/exhaustive-deps */
export const useStytchJwt = () => {
  const { isInitialized } = useStytchMember();
  const { session } = useStytchB2BClient();
  const [jwtExpiryCounter, setJwtExpiryCounter] = useState(0);

  const sessionJwt = useMemo(() => {
    if (!isInitialized || !session) return null;
    return session.getTokens()?.session_jwt;
  }, [isInitialized, session, jwtExpiryCounter]);

  const decoded = sessionJwt ? jwtDecode(sessionJwt) : null;
  const expiresIn = decoded ? decoded.exp - Math.floor(Date.now() / 1000) : -1;

  useEffect(() => {
    if (!session) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    // stytch automatically refreshes its 5 minute jwt every 3 minutes;
    // we create a timer to re-memoize the jwt using the expiry time, less
    // a minute and half, to give the library a bit of wiggle room to perform
    // the jwt exhange.
    if (expiresIn > 0) {
      timeoutId = setTimeout(
        () => {
          setJwtExpiryCounter((c) => c + 1);
        },
        Math.max(expiresIn * 1000 - 90000, 0),
      );
    }
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [isInitialized, session, expiresIn]);

  return sessionJwt;
};
/* eslint-enable react-hooks/exhaustive-deps */
