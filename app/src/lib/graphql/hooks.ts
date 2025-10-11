'use client';

import { useStytchMember } from '@stytch/nextjs/b2b';
import { useMemo } from 'react';
import useSWR from 'swr';

import { useGraphqlSubscription } from '@/lib/graphql/websocket';

import { useStytchJwt } from '../stytch/useStytchJwt';
import { getHasuraRequester } from './requesters';
import {
  OriginGraphqlSdkMethodName,
  OriginGraphqlSdkMethodParams,
  OriginGraphqlSdkMethodResult,
  getSdk,
  getSwrFetcher,
} from './sdk';

const GRAPHQL_API_URL = process.env.NEXT_PUBLIC_HASURA_GRAPHQL_ENDPOINT!;

export const useGraphqlUser = () => {
  const { member, isInitialized } = useStytchMember();
  const { data: { origin_user: [user] = [] } = {}, isLoading } =
    useSwrWithGraphqlSdk('GetUser', { email: member?.email_address || '' });

  return {
    user,
    isLoading: !isInitialized ? true : isLoading,
  };
};

export const useGraphqlUserSubscription = () => {
  const { member } = useStytchMember();

  const subscriptionVariables = useMemo(
    () => (member ? { email: member.email_address || '' } : undefined),
    [member],
  );

  const { data, error } = useGraphqlSubscription(
    'UserSubscription',
    subscriptionVariables,
  );

  return {
    graphqlUser: data?.origin_user?.[0],
    error,
  };
};
export function useGraphqlSdk(role?: string) {
  const sessionJwt = useStytchJwt();
  return useMemo(() => {
    if (!sessionJwt) return null;
    return getSdk(getHasuraRequester(GRAPHQL_API_URL, role, sessionJwt));
  }, [sessionJwt, role]);
}

export function useSwrWithGraphqlSdk<M extends OriginGraphqlSdkMethodName>(
  method: M,
  params: OriginGraphqlSdkMethodParams<M> | undefined, // swr will not run if this is undefined, must pass empty params if you want it to run with no params
  config?: Parameters<typeof useSWR<OriginGraphqlSdkMethodResult<M>>>[2],
) {
  const sdk = useGraphqlSdk();
  const swr = useSWR<OriginGraphqlSdkMethodResult<M>>(
    [method, params, sdk],
    sdk && params ? () => getSwrFetcher(sdk, method, params) : null,
    config,
  );

  return {
    ...swr,
    isLoading: !sdk || swr.isLoading, // override isLoading to also be true if the sdk isn't available
  };
}
