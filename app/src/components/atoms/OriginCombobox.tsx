'use client';

import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from '@headlessui/react';
import { ChevronsUpDownIcon } from 'lucide-react';
import { Fragment, ReactNode, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';

import { cn } from '@/lib/utils/cn';
import { useMounted } from '@/lib/utils/useMounted';

export interface IOriginComboboxItem<T> {
  name: string;
  id: string;
  value: T;
  icon?: ReactNode;
  activeIcon?: ReactNode;
}

export const OriginCombobox = <T,>({
  items,
  query,
  setQuery,
  selectedItem,
  setSelectedItem,
  filterFunction,
  className,
  inputClassName,
  onKeyDown,
  badgeIcon,
}: {
  items: IOriginComboboxItem<T>[];
  query: string;
  setQuery: (query: string) => unknown;
  selectedItem: IOriginComboboxItem<T> | undefined;
  setSelectedItem: (item: IOriginComboboxItem<T> | undefined) => unknown;
  filterFunction?: (query: string, item: IOriginComboboxItem<T>) => boolean;
  className?: string;
  inputClassName?: string;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => unknown;
  badgeIcon?: ReactNode; // Recommended example: <CheckBadgeIcon className="fill-green-500 w-5 h-5" />
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const mounted = useMounted();
  const filteredItems = useMemo(
    () =>
      filterFunction
        ? items.filter((item) => filterFunction(query, item))
        : items,
    [items, query, filterFunction],
  );

  return (
    <Combobox<IOriginComboboxItem<T>>
      value={selectedItem}
      onChange={(item) => {
        setSelectedItem(item || undefined);
        setQuery(item?.name || '');
      }}
    >
      <div className={cn('flex items-center gap-2 relative', className)}>
        <ComboboxInput
          ref={inputRef}
          className={cn(
            'grow bg-background border-2 border-neutral-300 rounded-md p-2',
            'pr-6', // space for the Combobox.Button
            inputClassName,
          )}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelectedItem(undefined);
          }}
          onKeyDown={onKeyDown}
          value={query}
          displayValue={(item: IOriginComboboxItem<T>) => item?.name || ''}
        />
        <ComboboxButton className="absolute inset-y-2 pr-1 right-0 flex items-center">
          <ChevronsUpDownIcon
            className="h-5 w-5 text-neutral-400"
            aria-hidden="true"
          />
        </ComboboxButton>
        {badgeIcon && (
          <div className="absolute inset-y-2 pr-6 right-0 flex items-center">
            {badgeIcon}
          </div>
        )}
      </div>

      {mounted &&
        createPortal(
          <ComboboxOptions
            className={cn(
              'fixed z-100', // these are key to making it work with the portal
              'rounded overflow-hidden bg-background shadow-lg', // make it look like a dropdown panel
              'border', // border
              'min-w-(--input-width)', // set width via Headless-exposed CSS variable
            )}
            anchor="bottom"
          >
            {filteredItems.slice(0, 5).map((item) => (
              /* Use the `active` state to conditionally style the active option. */
              /* Use the `selected` state to conditionally style the selected option. */
              <ComboboxOption key={item.id} value={item} as={Fragment}>
                {({ active, selected }) => (
                  <li
                    className={cn(
                      'not-first:border-t', // border between items
                      'flex items-center p-2 cursor-pointer',
                      active ? 'bg-blue-500 text-white' : 'text-foreground', // highlight active item
                    )}
                  >
                    {selected && (
                      <div className="w-[10px] h-[10px] bg-blue-500" />
                    )}
                    {active ? item.activeIcon : item.icon}
                    {item.name}
                  </li>
                )}
              </ComboboxOption>
            ))}
          </ComboboxOptions>,
          document.body,
        )}
    </Combobox>
  );
};
