import { JsonValue, SourceFragment } from '@/lib/graphql/sdk';

export enum SharingResourceType {
  Source = 'Source',
}

export type TransformError = {
  message: string;
  ruleIndex?: number;
  actionIndex?: number;
  expressionIndex?: number;
  key?: string;
};

export const makePreview = async ({
  sourceFragment,
  page,
  transformConfig,
}: {
  sourceFragment: SourceFragment;
  page?: number;
  transformConfig: JsonValue;
}) => {
  return await fetch(`/api/preview`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sourceFragment,
      page,
      transformConfig,
    }),
  });
};
