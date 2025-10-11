'use client';

import { print } from 'graphql';
import { Client, createClient } from 'graphql-ws';
import { useEffect, useMemo, useState } from 'react';

import { useStytchJwt } from '../stytch/useStytchJwt';
import { getAdminHeaders } from './requesters';
import {
  OriginGraphqlSubscriptionDocumentLookup,
  OriginGraphqlSubscriptionMethodName,
  OriginGraphqlSubscriptionMethodParams,
  OriginGraphqlSubscriptionMethodResult,
} from './sdk';

const GRAPHQL_WEBSOCKET_URL =
  process.env.NEXT_PUBLIC_HASURA_WS_GRAPHQL_ENDPOINT!;

export const startGraphqlSubscription = <
  M extends OriginGraphqlSubscriptionMethodName,
  R extends OriginGraphqlSubscriptionMethodResult<M>,
  V extends OriginGraphqlSubscriptionMethodParams<M>,
>(
  wsClient: Client,
  methodName: M,
  variables: V,
  onNext: (newResult: R) => void = () => {},
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onError: (err: any) => void = () => {},
  onComplete: () => unknown = () => {},
) => {
  const document = OriginGraphqlSubscriptionDocumentLookup[methodName];
  if (!document) throw new Error(`No document found for method: ${methodName}`);
  return wsClient.subscribe(
    {
      query: print(document),
      variables,
    },
    {
      next: ({ data }) => onNext(data as R),
      error: onError,
      complete: onComplete,
    },
  );
};

export function useGraphqlWsClient(role?: string) {
  const sessionJwt = useStytchJwt();
  return useMemo(() => {
    if (!sessionJwt) return null;
    return createClient({
      url: GRAPHQL_WEBSOCKET_URL,
      connectionParams: {
        headers: {
          ...getAdminHeaders(),
          Authorization: `Bearer ${sessionJwt}`,
          ...(role ? { 'x-hasura-role': role } : {}),
        },
      },
    });
  }, [sessionJwt, role]);
}

export const useGraphqlSubscription = <
  M extends OriginGraphqlSubscriptionMethodName,
  R extends OriginGraphqlSubscriptionMethodResult<M>,
  V extends OriginGraphqlSubscriptionMethodParams<M>,
>(
  methodName: M,
  variables?: V, // if variables is undefined, subscription will not start
) => {
  const [data, setData] = useState<R | null>(null);
  const [error, setError] = useState<string | null>(null);

  const client = useGraphqlWsClient();

  useEffect(() => {
    if (client && variables) {
      console.log('starting subscription');
      const dispose = startGraphqlSubscription<M, R, V>(
        client,
        methodName,
        variables,
        setData,
        setError,
      );

      return () => {
        console.log('ending subscription');
        dispose?.();
      };
    }
  }, [methodName, variables, client]);

  return { data, error };
};
