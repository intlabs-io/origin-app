'use client';

import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'react-toastify';

import { OriginButton } from '@/components/atoms/OriginButton';
import { OriginInput } from '@/components/atoms/OriginInput';
import OriginModal from '@/components/atoms/OriginModal';
import { useGraphqlSdk } from '@/lib/graphql/hooks';
import { GroupMinFragment, UserMinFragment } from '@/lib/graphql/sdk';
import getError from '@/lib/utils/getError';
import { logger } from '@/lib/utils/logger';
import { getRoute } from '@/lib/utils/routes';
import { Location, isLocation } from '@/types/location';
import { DocShare } from '@/types/shares/doc';
import { StructuredShare } from '@/types/shares/structured';
import { XlsxShare } from '@/types/shares/xlsx';

import { ShareModalLocation } from './ShareModalLocation';
import { ShareModalUsersAndGroups } from './ShareModalUsersAndGroups';

export default observer(function ShareModal({
  share,
  modal,
  setModal,
}: {
  share: DocShare | XlsxShare | StructuredShare;
  modal: boolean;
  setModal: (modal: boolean) => void;
}) {
  const { sourceFragment, shareFragment, serializedRules } = share;
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const graphqlSdk = useGraphqlSdk();

  const defaultRecipientUsers =
    shareFragment?.user__shares.map((s) => s.user) || [];
  const [recipientUsers, setRecipientUsers] = useState<UserMinFragment[]>(
    defaultRecipientUsers,
  );

  const defaultRecipientGroups =
    shareFragment?.group__shares.map((s) => s.group) || [];
  const [recipientGroups, setRecipientGroups] = useState<GroupMinFragment[]>(
    defaultRecipientGroups,
  );

  const defaultLocation = isLocation(shareFragment?.location)
    ? shareFragment?.location
    : undefined;
  const [shareLocation, setShareLocation] = useState<Location | undefined>(
    defaultLocation,
  );

  const [shareName, setShareName] = useState<string>(shareFragment?.name || '');

  const router = useRouter();

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    let saved: boolean = false;
    if (shareFragment) {
      // this means the share isn't saved in the DB
      // we need to insert the share

      try {
        await graphqlSdk?.UpdateShare({
          id: shareFragment.id,
          name: shareName,
          location: shareLocation,
          transform_config: serializedRules,
          recipient_groups: recipientGroups.map((g) => ({
            group_id: g.id,
            share_id: shareFragment.id,
          })),
          recipient_users: recipientUsers.map((u) => ({
            user_id: u.id,
            share_id: shareFragment.id,
          })),
          recipient_group_id_whitelist: recipientGroups.map((g) => g.id),
          recipient_user_id_whitelist: recipientUsers.map((u) => u.id),
        });
        saved = true;
      } catch (err) {
        toast.error('There was an error updating your share.');
        logger.error(`Error updating share: ${getError(err).message}`);
      }
    } else {
      // this means the share isn't saved in the DB
      // we need to insert the share

      try {
        await graphqlSdk?.InsertShare({
          share: {
            source_id: sourceFragment.id,
            name: shareName,
            location: shareLocation,
            transform_config: serializedRules,
            user__shares: {
              data: recipientUsers.map((u) => ({ user_id: u.id })),
            },
            group__shares: {
              data: recipientGroups.map((g) => ({ group_id: g.id })),
            },
          },
        });
        saved = true;
      } catch (err) {
        toast.error('There was an error saving your new share.');
        logger.error(`Error saving share: ${getError(err).message}`);
      }
    }
    setIsSaving(false);
    if (saved) {
      router.push(getRoute('source-details', { sourceId: sourceFragment.id }));
    }
  };

  const reset = () => {
    setRecipientUsers(defaultRecipientUsers);
    setRecipientGroups(defaultRecipientGroups);
    setShareLocation(defaultLocation);
  };

  return (
    <OriginModal
      open={modal}
      setOpen={(open: boolean) => setModal(open)}
      titleContent={
        <span className="text-xl">
          Share source: {sourceFragment.name} ({sourceFragment.type})
        </span>
      }
      bottomBarContent={
        <>
          <OriginButton transparent onClick={reset}>
            Reset
          </OriginButton>
          <OriginButton onClick={handleSave} disabled={isSaving}>
            Share
          </OriginButton>
        </>
      }
      descriptionContent={
        <p>
          Use this dialog to set up sharing settings for this source. The
          transform settings you set up will be in effect for all shared users
          or groups.
        </p>
      }
    >
      <OriginInput
        placeholder="(Optional) Share Name is private, only visible to you."
        label="Share Name"
        value={shareName}
        className="mb-4"
        onChange={(ev) => setShareName(ev.target.value)}
      />
      <hr className="self-stretch my-2" />
      <h1 className="my-2 text-lg text-neutral">Users and Groups</h1>
      <ShareModalUsersAndGroups
        setRecipientUsers={setRecipientUsers}
        recipientUsers={recipientUsers}
        setRecipientGroups={setRecipientGroups}
        recipientGroups={recipientGroups}
      />
      <hr className="my-2" />
      <h1 className="my-2 text-lg">Location</h1>
      <ShareModalLocation
        location={shareLocation}
        setLocation={setShareLocation}
      />
    </OriginModal>
  );
});
