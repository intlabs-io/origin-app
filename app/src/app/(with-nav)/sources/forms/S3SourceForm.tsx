'use client';

import { FormProvider, useForm } from 'react-hook-form';

import { OriginInput } from '@/components/atoms/OriginInput';
import OriginPanel from '@/components/atoms/OriginPanel';
import SelectWithFormControl from '@/components/forms/SelectWithFormControl';
import { SourceFragment, isJsonObject } from '@/lib/graphql/sdk';
import { CredentialType } from '@/types';

import {
  CommonSourceFormData,
  CommonSourceFormFields,
} from './CommonSourceFormFields';
import { CredentialSelector } from './CredentialSelector';
import { SourceFormBottomRow } from './SourceFormBottomRow';

const S3_REGIONS = [
  { name: 'us-east-1 (N. Virginia)', id: 'us-east-1' },
  { name: 'us-east-2 (Ohio)', id: 'us-east-2' },
  { name: 'us-west-1 (N. California)', id: 'us-west-1' },
  { name: 'us-west-2 (Oregon)', id: 'us-west-2' },
  { name: 'ca-central-1 (Central)', id: 'ca-central-1' },
  { name: 'eu-west-1 (Ireland)', id: 'eu-west-1' },
  { name: 'eu-west-2 (London)', id: 'eu-west-2' },
  { name: 'eu-central-1 (Frankfurt)', id: 'eu-central-1' },
  { name: 'sa-east-1 (São Paulo)', id: 'sa-east-1' },
  { name: 'ap-south-1 (Mumbai)', id: 'ap-south-1' },
  { name: 'ap-northeast-2 (Seoul)', id: 'ap-northeast-2' },
  { name: 'ap-southeast-1 (Singapore)', id: 'ap-southeast-1' },
  { name: 'ap-southeast-2 (Sydney)', id: 'ap-southeast-2' },
  { name: 'ap-northeast-1 (Tokyo)', id: 'ap-northeast-1' },
];

export interface S3SourceFormData extends CommonSourceFormData {
  url: string;
  credentialId: string | null;
  regionId: string;
}

export const S3SourceForm = ({ source }: { source?: SourceFragment }) => {
  const form = useForm<S3SourceFormData>({
    defaultValues: {
      name: source?.name,
      description: source?.description || undefined,
      credentialId: null,
      regionId:
        isJsonObject(source?.storage_connection_info) &&
        typeof source?.storage_connection_info?.region === 'string'
          ? source.storage_connection_info.region
          : undefined,
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = handleSubmit((data) => {
    // submit handler
    // upsert form here
  });

  return (
    <OriginPanel
      topBar={
        <span className="text-lg">
          {source ? 'Edit' : 'Add New'} Source - AWS S3 Bucket
        </span>
      }
      bottomBar={
        <SourceFormBottomRow
          onReset={reset}
          onSubmit={onSubmit}
          isSubmitting={isSubmitting}
          submitIsDisabled={isSubmitting || Object.keys(errors).length > 0}
        />
      }
    >
      <FormProvider {...form}>
        <form onSubmit={onSubmit} className="flex flex-col gap-2 py-2">
          <CommonSourceFormFields register={register} />
          <CredentialSelector
            {...register('credentialId', {
              required: 'Credential is required for S3.',
            })}
            type={CredentialType.S3}
          />
          <OriginInput
            label="Bucket URL"
            {...register('url', {
              required: 'The URL for your S3 bucket is required.',
            })}
          />

          <SelectWithFormControl
            {...register('regionId', { required: 'Region is required' })}
            placeholder="Select region"
            items={S3_REGIONS.map((r) => ({
              id: r.id,
              value: r.id,
              content: r.name,
            }))}
            label="Region"
          />
        </form>
      </FormProvider>
    </OriginPanel>
  );
};
