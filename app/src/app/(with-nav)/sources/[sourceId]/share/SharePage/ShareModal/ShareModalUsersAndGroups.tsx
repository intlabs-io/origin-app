'use client';

import { GroupIcon, UserIcon } from 'lucide-react';
import { useState } from 'react';

import { OriginButton, SmallXButton } from '@/components/atoms/OriginButton';
import {
  IOriginComboboxItem,
  OriginCombobox,
} from '@/components/atoms/OriginCombobox';
import { RowSkeleton } from '@/components/atoms/skeleton';
import { useSwrWithGraphqlSdk } from '@/lib/graphql/hooks';
import { GroupMinFragment, UserMinFragment } from '@/lib/graphql/sdk';

export const ShareModalUsersAndGroups = ({
  recipientUsers,
  setRecipientUsers,
  recipientGroups,
  setRecipientGroups,
}: {
  recipientUsers: UserMinFragment[];
  setRecipientUsers: (recipientUsers: UserMinFragment[]) => unknown;
  recipientGroups: GroupMinFragment[];
  setRecipientGroups: (recipientGroups: GroupMinFragment[]) => unknown;
}) => {
  const [selectedComboboxItem, setSelectedComboboxItem] = useState<
    IOriginComboboxItem<UserMinFragment | GroupMinFragment> | undefined
  >(undefined);

  const [comboboxQuery, setComboboxQuery] = useState<string>('');
  const { data: usersResult, isLoading: isLoadingUsers } = useSwrWithGraphqlSdk(
    'GetUsers',
    {},
  );

  const allUsers = usersResult?.origin_user;

  const { data: groupsResult, isLoading: isLoadingGroups } =
    useSwrWithGraphqlSdk('GetGroups', {});
  const allGroups = groupsResult?.origin_group;

  const recipientUserListElements = recipientUsers.map((user) => (
    <li
      className="flex items-center group "
      key={`shared-to-user-${user.email}`}
    >
      <UserIcon className="w-5 h-5 fill-neutral-500 mr-2" />
      <span>
        {user.name} ({user.email})
      </span>
      <SmallXButton
        className="ml-1 opacity-0 group-hover:opacity-100"
        onClick={() => removeUserFromRecipientList(user)}
      />
    </li>
  ));
  const recipientGroupListElements = recipientGroups.map((group) => (
    <li className="flex items-center group" key={`shared-to-group-${group.id}`}>
      <GroupIcon className="w-6 h-6 fill-neutral-500 mr-2" />
      <span>{group.name}</span>
      <SmallXButton
        className="ml-1 opacity-0 group-hover:opacity-100"
        onClick={() => removeGroupFromRecipientList(group)}
      />
    </li>
  ));

  let recipientListElements = [
    ...recipientUserListElements,
    ...recipientGroupListElements,
  ];

  if (recipientListElements.length === 0) {
    recipientListElements = [
      <li key="no-recipients" className="text-neutral">
        No users or groups have been added to this Share yet.
      </li>,
    ];
  }

  const addUserToListRecipientList = (user: UserMinFragment) => {
    if (!recipientUsers.find((u) => u.id === user.id)) {
      setRecipientUsers([...recipientUsers, user]);
    }
    setSelectedComboboxItem(undefined);
    setComboboxQuery('');
  };

  const removeUserFromRecipientList = (user: UserMinFragment) => {
    setRecipientUsers(recipientUsers.filter((u) => u.id !== user.id));
  };

  const addGroupToRecipientList = (group: GroupMinFragment) => {
    if (!recipientGroups.find((g) => g.id === group.id)) {
      setRecipientGroups([...recipientGroups, group]);
    }
    setSelectedComboboxItem(undefined);
    setComboboxQuery('');
  };

  const removeGroupFromRecipientList = (group: GroupMinFragment) => {
    setRecipientGroups(recipientGroups.filter((g) => g.id !== group.id));
  };

  const comboBox = (
    <OriginCombobox
      query={comboboxQuery}
      setQuery={setComboboxQuery}
      items={[
        ...(allUsers || []).map((user) => ({
          id: user.id,
          name: `${user.name} (${user.email})`,
          value: user,
          icon: <UserIcon className="w-5 h-5 fill-neutral-500 mr-2" />,
          activeIcon: <UserIcon className="w-5 h-5 fill-white mr-2" />,
        })),
        ...(allGroups || []).map((group) => ({
          id: group.id,
          name: group.name,
          value: group,
          icon: <GroupIcon className="w-5 h-5 fill-neutral-500 mr-2" />,
          activeIcon: <GroupIcon className="w-5 h-5 fill-white mr-2" />,
        })),
      ]}
      selectedItem={selectedComboboxItem}
      setSelectedItem={setSelectedComboboxItem}
      className="flex-grow"
      onKeyDown={(event) => {
        if (event.key === 'Enter' && selectedComboboxItem) {
          if (selectedComboboxItem.value.__typename === 'origin_group') {
            // if value is a string, it's a group, add group to list
            addGroupToRecipientList(selectedComboboxItem.value);
          } else if (selectedComboboxItem.value.__typename === 'origin_user') {
            // if value is a User, add user to list
            addUserToListRecipientList(selectedComboboxItem.value);
          }
        }
      }}
      filterFunction={(
        query: string,
        item: IOriginComboboxItem<UserMinFragment | GroupMinFragment>,
      ) => {
        if (item.value.__typename === 'origin_group') {
          // groups

          const group = item.value;

          return (
            !recipientGroups.some((g) => g.id === group.id) && // Exclude groups already shared to
            (query === '' || // If no query, show all groups
              group.name.toLowerCase().includes(query.toLowerCase())) // If query matches group name
          );
        } else if (item.value.__typename === 'origin_user') {
          // users
          const user = item.value;
          return (
            !recipientUsers.some((u) => u.id === user.id) && // Exclude users already shared to
            (query === '' || // If no query, show all users
              user.name?.toLowerCase().includes(query.toLowerCase()) || // If query matches name
              user.email.toLowerCase().includes(query.toLowerCase())) // If query matches email
          );
        } else {
          return false; // typescript should be able to detect that this can't happen, but as of now, it can't
        }
      }}
    />
  );

  return (
    <div className="flex flex-col">
      <span className="text-sm  text-neutral">Add another user or group</span>
      <div className="flex items-center gap-2">
        {comboBox}
        <OriginButton
          className="ml-2"
          disabled={!selectedComboboxItem}
          onClick={() => {
            if (selectedComboboxItem) {
              if (selectedComboboxItem.value.__typename === 'origin_group') {
                addGroupToRecipientList(selectedComboboxItem.value);
              } else if (
                selectedComboboxItem.value.__typename === 'origin_user'
              ) {
                // if value is a User, add user to list
                addUserToListRecipientList(selectedComboboxItem.value);
              }
              setSelectedComboboxItem(undefined);
            }
          }}
        >
          Add
        </OriginButton>
      </div>
      <span className="text-sm mt-4">Shared with:</span>
      <ul className="flex flex-col gap-2 mt-2 mb-4">
        {isLoadingUsers || isLoadingGroups ? (
          <RowSkeleton />
        ) : (
          recipientListElements
        )}
      </ul>
    </div>
  );
};
