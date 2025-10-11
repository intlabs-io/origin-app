'use client';

import { toast } from 'react-toastify';

import { OriginButton } from '@/components/atoms/OriginButton';
import OriginModal from '@/components/atoms/OriginModal';
import { useGraphqlSdk } from '@/lib/graphql/hooks';
import { SourceMinFragment } from '@/lib/graphql/sdk';
import getError from '@/lib/utils/getError';

export default function DeleteSourceModal({
  sourceToDelete,
  setSourceToDelete,
  didDeleteSource,
}: {
  sourceToDelete: SourceMinFragment | undefined;
  setSourceToDelete: (source: SourceMinFragment | undefined) => void;
  didDeleteSource: () => void;
}) {
  const graphqlSdk = useGraphqlSdk();

  const onDelete = async () => {
    if (!graphqlSdk) return;
    try {
      if (sourceToDelete?.id) {
        await graphqlSdk.DeleteSource({
          id: sourceToDelete.id,
        });
        setSourceToDelete(undefined);
        didDeleteSource();
      }
    } catch (error) {
      toast.error(`Unable to delete source. Error: ${getError(error).message}`);
    }
  };

  return (
    <OriginModal
      open={!!sourceToDelete}
      setOpen={(open) => {
        if (!open) setSourceToDelete(undefined);
      }}
      bottomBarContent={
        <>
          <OriginButton
            transparent
            onClick={() => setSourceToDelete(undefined)}
          >
            Cancel
          </OriginButton>
          <OriginButton
            buttonStyle="danger"
            id="button-remove"
            onClick={onDelete}
          >
            Delete
          </OriginButton>
        </>
      }
    >
      <div className="mt-2">
        <p className="mb-2">
          Are you sure you want to remove <b>{sourceToDelete?.name}</b>?
        </p>
        <p className="mb-2">
          This will prevent the source from being used for any future workflow,
          <br />
          but will not remove any workflow records, or sources created through
          COPY and REDACT actions.
        </p>
      </div>
    </OriginModal>
  );
}
