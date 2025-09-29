import type { CodegenConfig } from '@graphql-codegen/cli';
import 'dotenv/config';

import SubscriptionDocLookupPlugin from './plugins/subscription-doc-lookup';

const config: CodegenConfig = {
  schema: {
    [process.env.HASURA_GRAPHQL_ENDPOINT!]: {
      headers: {
        'x-hasura-admin-secret': process.env.HASURA_ADMIN_SECRET!,
      },
    },
  },

  documents: ['graphql/**/*.graphql'],
  pluginLoader: (name: string) => {
    if (name === 'subscription-doc-lookup') return SubscriptionDocLookupPlugin;
    return require(name);
  },
  generates: {
    './generated/sdk.ts': {
      plugins: [
        {
          add: {
            content: `
              export type JsonObject = { [key: string]: JsonValue | undefined };
              export type JsonValue =
                | string
                | number
                | boolean
                | null
                | JsonValue[]
                | JsonObject;

              export function isPlainObject(
                value: unknown,
              ): value is Record<string, unknown> {
                if (typeof value !== 'object' || value === null) return false;
                const proto = Object.getPrototypeOf(value);
                return proto === Object.prototype || proto === null;
              }

              export function isJsonObject(value: unknown): value is JsonObject {
                return isPlainObject(value) && Object.values(value).every(isJsonValue);
              }

              export function isJsonValue(value: unknown): value is JsonValue {
                if (typeof value === 'number') return Number.isFinite(value);
                if (
                  typeof value === 'string' ||
                  typeof value === 'boolean' ||
                  value === null
                ) {
                  return true;
                }
                if (Array.isArray(value)) {
                  return value.every(isJsonValue);
                }
                if (isPlainObject(value)) {
                  return Object.values(value).every(isJsonValue);
                }
                return false;
              }
            `.trim(),
            placement: 'prepend',
          },
        },
        {
          add: {
            content: `
              export type OriginGraphqlSdkMethodName = keyof Sdk;

              export type OriginGraphqlSdkMethodParams<M extends OriginGraphqlSdkMethodName> =
                Parameters<Sdk[M]>[0];

              export type OriginGraphqlSdkMethodResult<M extends OriginGraphqlSdkMethodName> =
                Awaited<ReturnType<Sdk[M]>>;

              export type OriginGraphqlSubscriptionMethodName =
                keyof typeof OriginGraphqlSubscriptionDocumentLookup;

              export type OriginGraphqlSubscriptionDocument =
                (typeof OriginGraphqlSubscriptionDocumentLookup)[OriginGraphqlSubscriptionMethodName];

              // Utility to extract the inner type of AsyncIterable<T>
              type UnwrapAsyncIterable<T> = T extends AsyncIterable<infer U> ? U : T;

              // Maps a subscription method to its input param type
              export type OriginGraphqlSubscriptionMethodParams<
                M extends OriginGraphqlSubscriptionMethodName,
              > = Parameters<Sdk[M]>[0];

              // Maps a subscription method to its unwrapped result type
              export type OriginGraphqlSubscriptionMethodResult<
                M extends OriginGraphqlSubscriptionMethodName,
              > = UnwrapAsyncIterable<ReturnType<Sdk[M]>>;

              // Type-safe generic fetcher usable with SWR, React Query, etc.
              export const getSwrFetcher = <
                M extends OriginGraphqlSdkMethodName,
                P extends OriginGraphqlSdkMethodParams<M>,
                R extends OriginGraphqlSdkMethodResult<M>,
              >(
                sdk: Sdk,
                method: M,
                params: P,
              ): Promise<R> => {
                return (sdk[method] as (p: P) => Promise<R>)(params);
              };
            `.trim(),
            placement: 'append',
          },
        },
        'typescript',
        'typescript-operations',
        'typescript-resolvers',
        'typescript-generic-sdk',
        { 'subscription-doc-lookup': {} },
      ],
      config: {
        fetcher: 'fetch',
        dedupeFragments: true,
        skipTypename: false,
        operationResultSuffix: 'Result',
        scalars: {
          uuid: 'string',
          timestamptz: 'string',
          jsonb: 'JsonValue',
        },
      },
    },
  },
  hooks: {
    afterAllFileWrite: ['prettier --write'],
  },
};

export default config;
