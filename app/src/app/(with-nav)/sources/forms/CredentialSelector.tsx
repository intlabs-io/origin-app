import { UseFormRegisterReturn } from 'react-hook-form';

import SelectWithFormControl from '@/components/forms/SelectWithFormControl';
import { useSwrWithGraphqlSdk } from '@/lib/graphql/hooks';
import { CredentialType } from '@/types';

type CredentialSelectorProps = {
  type: CredentialType;
  label?: string;
} & UseFormRegisterReturn;

export const CredentialSelector = ({
  type,
  label = 'Credential',
  ...registerProps
}: CredentialSelectorProps) => {
  const { data: credentialData } = useSwrWithGraphqlSdk('GetCredentials', {});
  const credentials = (credentialData?.origin_credential || []).filter(
    (c) => c.type === type,
  );

  return (
    <SelectWithFormControl
      {...registerProps}
      items={[
        {
          id: 'none',
          value: null,
          content: 'No credential',
        },
        ...credentials.map((c) => ({
          id: c.id,
          value: c.id,
          content: c.name,
        })),
      ]}
      label={label}
    />
  );
};
