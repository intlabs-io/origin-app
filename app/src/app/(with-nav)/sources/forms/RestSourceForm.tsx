'use client';

import { useRouter } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { OriginInput } from '@/components/atoms/OriginInput';
import OriginPanel from '@/components/atoms/OriginPanel';
import { useGraphqlSdk, useGraphqlUser } from '@/lib/graphql/hooks';
import { SourceFragment } from '@/lib/graphql/sdk';
import { getRoute } from '@/lib/utils/routes';
import { CredentialType, SourceType, StorageType } from '@/types';

import {
  CommonSourceFormData,
  CommonSourceFormFields,
} from './CommonSourceFormFields';
import { CredentialSelector } from './CredentialSelector';
import { SourceFormBottomRow } from './SourceFormBottomRow';

export interface RestSourceFormData extends CommonSourceFormData {
  url: string;
  credentialId: string | null;
}

export const RestSourceForm = ({
  source,
}: {
  source?: SourceFragment; // if source is provided, we treat this is an "edit" form
}) => {
  const graphqlSdk = useGraphqlSdk();
  const { user } = useGraphqlUser();
  const router = useRouter();
  const form = useForm<RestSourceFormData>({
    defaultValues: {
      name: source?.name,
      description: source?.description || undefined,
      credentialId: null,
    },
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;
  const onSubmit = handleSubmit(async (formData) => {
    if (!graphqlSdk || !user) {
      toast.error('Cannot save: user/session not ready.');
      return;
    }
    try {
      await graphqlSdk.UpsertSource({
        object: {
          id: source?.id,
          name: formData.name,
          description: formData.description,
          storage_type: StorageType.REST,
          type: SourceType.JSON,
          credential_id: formData.credentialId,
          storage_connection_info: { url: formData.url },
          ...(source?.id ? {} : { owner_id: user.id }),
        },
      });
      toast.success(`Successfully ${source ? 'updated' : 'added'} source.`);
      router.push(getRoute('source-list'));
    } catch {
      toast.error('Failed to save source.');
    }
  });

  return (
    <OriginPanel
      topBar={
        <span className="text-lg">
          {source ? 'Edit' : 'Add New'} Source - REST API
        </span>
      }
      bottomBar={
        <SourceFormBottomRow
          onReset={reset}
          onSubmit={onSubmit}
          isSubmitting={isSubmitting}
          submitIsDisabled={
            isSubmitting ||
            !graphqlSdk ||
            !user ||
            Object.keys(errors).length > 0
          }
        />
      }
    >
      <FormProvider {...form}>
        <form onSubmit={onSubmit} className="flex flex-col gap-2 py-2">
          <CommonSourceFormFields register={register} />
          <CredentialSelector
            {...register('credentialId')}
            type={CredentialType.REST}
          />
          <OriginInput
            label="URL"
            {...register('url', {
              required: 'The URL for your REST API endpoint is required.',
              validate: (v) => {
                try {
                  new URL(v);
                  return true;
                } catch {
                  return 'Please enter a valid URL.';
                }
              },
            })}
          />
        </form>
      </FormProvider>
    </OriginPanel>
  );
};
