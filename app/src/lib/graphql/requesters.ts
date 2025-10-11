import { DocumentNode } from 'graphql';

export const getAdminHeaders = () => {
  const devMode = process.env.NODE_ENV === 'development';
  const adminSecret = process.env.NEXT_PUBLIC_HASURA_ADMIN_SECRET;
  return devMode && typeof adminSecret === 'string'
    ? { 'x-hasura-admin-secret': adminSecret }
    : {};
};

export const getFetchRequester = <C>({
  graphqlUrl,
  headers,
}: {
  graphqlUrl: string;
  headers?: Record<string, string>;
}) => {
  return async <R, V>(
    doc: DocumentNode,
    variables?: V,
    opts?: C,
  ): Promise<R> => {
    const response = await fetch(graphqlUrl, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...headers,
      },
      body: JSON.stringify({
        query: doc.loc?.source.body,
        variables,
        opts,
      }),
    });

    const responseJson = (await response?.json()) as { data?: R };

    if (!responseJson?.data) {
      throw new Error(`Malformed result: ${JSON.stringify(responseJson)}`);
    }

    return responseJson.data;
  };
};

export const getHasuraRequester = <C>(
  graphqlUrl: string,
  role?: string,
  token?: string,
  customHeaders?: Record<string, string>,
) => {
  let headers: Record<string, string> = { ...customHeaders };
  if (role) headers['x-hasura-role'] = role;
  if (token) headers['Authorization'] = `Bearer ${token}`;
  headers = { ...headers, ...(getAdminHeaders() as Record<string, string>) };
  return getFetchRequester<C>({ graphqlUrl, headers });
};
