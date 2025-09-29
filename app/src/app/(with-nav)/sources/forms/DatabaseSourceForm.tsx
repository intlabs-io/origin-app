'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { OriginCheckbox } from '@/components/atoms/OriginCheckbox';
import { OriginInput } from '@/components/atoms/OriginInput';
import OriginPanel from '@/components/atoms/OriginPanel';
import TextArea from '@/components/atoms/TextArea';
import { useGraphqlSdk, useGraphqlUser } from '@/lib/graphql/hooks';
import { SourceFragment } from '@/lib/graphql/sdk';
import getError from '@/lib/utils/getError';
import { logger } from '@/lib/utils/logger';
import { getRoute } from '@/lib/utils/routes';
import { CredentialType, SourceType, StorageType } from '@/types';

import {
  CommonSourceFormData,
  CommonSourceFormFields,
} from './CommonSourceFormFields';
import { CredentialSelector } from './CredentialSelector';
import { SourceFormBottomRow } from './SourceFormBottomRow';

export interface DatabaseSourceFormData extends CommonSourceFormData {
  host: string;
  database: string;
  table: string;
  query: string;
  credentialId: string | null;
}

export const DatabaseSourceForm = ({ source }: { source?: SourceFragment }) => {
  const form = useForm<DatabaseSourceFormData>({
    defaultValues: {
      name: source?.name,
      description: source?.description || undefined,
      credentialId: source?.credential_id || null,
    },
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const [enableSsl, setEnableSsl] = useState<boolean>(false);
  const graphqlSdk = useGraphqlSdk();
  const { user } = useGraphqlUser();
  const router = useRouter();

  const onSubmit = handleSubmit(async (formData) => {
    if (graphqlSdk && user) {
      try {
        await graphqlSdk.UpsertSource({
          object: {
            id: source?.id,
            name: formData.name,
            description: formData.description,
            storage_type: StorageType.RDB,
            owner_id: user.id,
            type: SourceType.SQL,
            credential_id: formData.credentialId,
            storage_connection_info: {
              ssl: enableSsl,
              host: formData.host,
              database: formData.database,
              table: formData.table,
              query: formData.query,
            },
          },
        });

        toast.success(`Successfully ${source ? 'updated' : 'added'} source.`);
        router.push(getRoute('source-list'));
      } catch (err) {
        const msg = `Error upserting source: ${getError(err).message}`;
        toast.error(msg);
        logger.error(msg);
      }
    }
  });

  return (
    <OriginPanel
      topBar={
        <span className="text-lg">
          {source ? 'Edit' : 'Add New'} Source - Database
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
      <p className="text-xs text-neutral mb-2">
        Use this form to add a new Source based on a Postgres database.
      </p>
      <FormProvider {...form}>
        <form onSubmit={onSubmit} className="flex flex-col gap-2 py-2">
          <CommonSourceFormFields register={register} />
          <OriginCheckbox
            label="SSL?"
            checked={enableSsl}
            onChange={(b) => setEnableSsl(b)}
          />
          <CredentialSelector
            {...register('credentialId')}
            type={CredentialType.RDB}
          />
          <OriginInput
            {...register('host', { required: 'The host is required' })}
            error={errors.host?.message}
            placeholder="region.client.com:PORT"
            label="Host"
          />
          <OriginInput
            {...register('database', {
              required: "the database's name is required",
              maxLength: {
                value: 50,
                message:
                  'the database name must be less than 50 characters long',
              },
            })}
            error={errors.database?.message}
            label="Database"
          />
          <OriginInput
            {...register('table', {
              required: 'The table of the DB is required',
              maxLength: {
                value: 50,
                message: 'the table name must be less than 50 characters long',
              },
            })}
            error={errors.table?.message}
            label="Table"
          />
          <TextArea
            {...register('query', {
              required: 'The query of the DB is required',
            })}
            errorMessage={errors.query?.message}
            rows={4}
            placeholder="SELECT * FROM users LIMIT 50;"
            label="Query"
          />
        </form>
      </FormProvider>
    </OriginPanel>
  );
};
