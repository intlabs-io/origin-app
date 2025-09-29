'use client';

import { Trash2Icon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'react-toastify';

import { OriginButton } from '@/components/atoms/OriginButton';
import OriginModal from '@/components/atoms/OriginModal';
import { ShareFragment, SourceFragment } from '@/lib/graphql/sdk';
import { cn } from '@/lib/utils/cn';
import { getRoute } from '@/lib/utils/routes';

const SourceDetailsActiveShareRow = ({
  share,
  source,
  didDelete,
}: {
  source: SourceFragment;
  share: ShareFragment;
  didDelete: () => unknown;
}) => {
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const recipientUsers = share.user__shares?.map((s) => s.user);
  const recipientGroups = share.group__shares?.map((g) => g.group);

  const handleDeleteShare = async () => {
    try {
      // TODO: add ability to delete share
      didDelete();
    } catch {
      toast.error('Share removal failed');
    }
  };

  let sharedToUsersElement = null;
  if (recipientUsers?.length === 1) {
    sharedToUsersElement = (
      <span className="whitespace-nowrap">
        {recipientUsers[0].name || recipientUsers[0].email}
      </span>
    );
  }
  if (recipientUsers?.length > 1) {
    sharedToUsersElement = (
      <span className="whitespace-nowrap">{recipientUsers.length} users</span>
    );
  }

  let sharedToGroupsElement = null;
  if (recipientGroups?.length === 1) {
    sharedToGroupsElement = (
      <span className="whitespace-nowrap">{recipientGroups[0].name}</span>
    );
  }
  if (recipientGroups?.length > 1) {
    sharedToGroupsElement = (
      <span className="whitespace-nowrap">{recipientGroups.length} groups</span>
    );
  }

  const and =
    recipientUsers?.length && recipientGroups?.length ? ' and ' : null;

  const sharedToElements =
    sharedToUsersElement || sharedToGroupsElement ? (
      <>
        <span key="shared-to">shared to </span>
        {sharedToUsersElement}
        {and}
        {sharedToGroupsElement}
      </>
    ) : (
      <span>not yet shared to any users or groups</span>
    );

  const shareContent = (
    <>
      <span className="font-extrabold text-foreground">
        {share.name || `Share #${share.share_index}`}
      </span>
      &nbsp;
      <span>{sharedToElements}</span>
    </>
  );

  return (
    <Link
      href={getRoute('share-edit', {
        sourceId: source.id,
        shareId: share.id,
      })}
      className={cn(
        'flex items-center text-neutral-800 p-2 group rounded transition-colors',
        'hover:bg-neutral-100 cursor-pointer',
      )}
    >
      <div className="flex-grow">{shareContent}</div>
      <OriginButton
        buttonStyle="circle"
        className={cn('transition-opacity opacity-0 group-hover:opacity-100')}
        onClick={(ev) => {
          ev.stopPropagation();
          ev.preventDefault();
          setShowDeleteModal(true);
        }}
      >
        <Trash2Icon width={20} height={20} />
      </OriginButton>
      <OriginModal
        open={showDeleteModal}
        setOpen={(open) => {
          if (!open) setShowDeleteModal(false);
        }}
        bottomBarContent={
          <>
            <OriginButton transparent onClick={() => setShowDeleteModal(false)}>
              Cancel
            </OriginButton>
            <OriginButton
              buttonStyle="danger"
              id="button-remove"
              onClick={() => handleDeleteShare()}
            >
              Delete
            </OriginButton>
          </>
        }
      >
        <div className="flex flex-col items-center">
          <span className="text-xl text-neutral">
            Are you sure you want to delete this share?
          </span>
          <br />
          <span className="text-neutral">{shareContent}</span>
          <br />
          <span className="text-neutral">
            This will remove access to the Share for the currently associated
            users and groups.
          </span>
        </div>
      </OriginModal>
    </Link>
  );
};

export default SourceDetailsActiveShareRow;
