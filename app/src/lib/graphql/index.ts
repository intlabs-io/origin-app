import { getHasuraRequester } from './requesters';
import { getSdk } from './sdk';

const GRAPHQL_API_URL = process.env.NEXT_PUBLIC_HASURA_GRAPHQL_ENDPOINT!;

export const getGraphqlSdk = (role?: string, token?: string) => {
  return getSdk(getHasuraRequester(GRAPHQL_API_URL, role, token));
};
