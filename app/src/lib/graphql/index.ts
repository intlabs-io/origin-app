import { cookies } from 'next/headers';

import getStytchClient from '@/lib/stytch/client';

import { getHasuraRequester } from './requesters';
import { getSdk } from './sdk';

const GRAPHQL_API_URL = process.env.NEXT_PUBLIC_HASURA_GRAPHQL_ENDPOINT!;

export const getGraphqlSdk = (role?: string, token?: string) => {
  return getSdk(getHasuraRequester(GRAPHQL_API_URL, role, token));
};

/**
 * Creates and returns a GraphQL SDK client authenticated with M2M credentials.
 * This should be used for server-side operations that don't have a user session.
 *
 * @returns Promise resolving to GraphQL SDK with M2M authentication
 * @throws Error if M2M credentials are not configured or token retrieval fails
 */
export async function getM2MGraphqlSdk() {
  const client = getStytchClient();

  // Get access token for M2M client
  const tokenResponse = await client.m2m.token({
    client_id: process.env.STYTCH_M2M_CLIENT_ID!,
    client_secret: process.env.STYTCH_M2M_CLIENT_SECRET!,
  });

  if (!tokenResponse.access_token) {
    throw new Error('Failed to get access token for M2M client');
  }

  // Get GraphQL SDK with M2M client access token and nextjs role
  return getGraphqlSdk('nextjs', tokenResponse.access_token);
}

/**
 * Creates and returns a GraphQL SDK client authenticated with a user's session.
 * This should be used for server-side operations that have a user session.
 *
 * @returns Promise resolving to GraphQL SDK with user authentication
 * @throws Error if user session is not available
 */
export async function getBackendUserGraphqlSdk(role?: string) {
  const cookieStore = await cookies();
  const sessionJwt = cookieStore.get('stytch_session_jwt');
  if (!sessionJwt) {
    throw new Error('User session not available');
  }
  return getGraphqlSdk(role, sessionJwt.value);
}
