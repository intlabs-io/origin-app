import {
  Field,
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react';
// CheckIcon must be from /outline, so that stroke width can be set
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import React from 'react';

import { cn } from '@/lib/utils/cn';

import { OriginInputErrorPopover } from './OriginInputErrorPopover';

type Align = 'start' | 'end';
type Placement = 'top' | 'right' | 'bottom' | 'left';
type AnchorToWithSelection =
  | `${Placement | 'selection'}`
  | `${Placement | 'selection'} ${Align}`;
type BaseAnchorProps = {
  /**
   * The `gap` is the space between the trigger and the panel.
   */
  gap: number | string;
  /**
   * The `offset` is the amount the panel should be nudged from its original position.
   */
  offset: number | string;
  /**
   * The `padding` is the minimum space between the panel and the viewport.
   */
  padding: number | string;
};
type AnchorPropsWithSelection =
  | false
  | AnchorToWithSelection
  | Partial<
      BaseAnchorProps & {
        /**
         * The `to` value defines which side of the trigger the panel should be placed on and its
         * alignment.
         */
        to: AnchorToWithSelection;
      }
    >;

export interface OriginSelectItem<T> {
  content: React.ReactNode;
  contentGenerator?: (
    item: OriginSelectItem<T>,
    isSelected: boolean,
  ) => React.ReactNode; // optional function to override content rendering
  id: string;
  value: T;
  disabled?: boolean;
  listboxOptionClassName?: string; // optional class name for the ListboxOption
}

export interface OriginSelectProps<T> {
  items: OriginSelectItem<T>[];
  selectedItem: OriginSelectItem<T> | undefined;
  setSelectedItem: (item: OriginSelectItem<T> | undefined) => unknown;
  className?: string;
  buttonClassName?: string;
  buttonContentGenerator?: (
    selectedItem: OriginSelectItem<T> | undefined,
    errorMessage?: string,
  ) => React.ReactNode; // optional function to override button content rendering
  labelClassName?: string;
  placeholder?: string;
  name?: string; // using this causes a hidden input element to be created for html form
  label?: string;
  disabled?: boolean;
  error?: string | { message: string };
  anchor?: React.ComponentProps<typeof ListboxOptions>['anchor']; // where to anchor the options list
}

export const getSelectItemForStringable = <T,>(
  simpleStringableItem: T,
): OriginSelectItem<T> => {
  const s = String(simpleStringableItem);
  return { content: s, id: s, value: simpleStringableItem };
};

export const OriginSelect = <T,>({
  items,
  selectedItem,
  setSelectedItem,
  placeholder = 'Select an option',
  className,
  buttonClassName,
  buttonContentGenerator,
  labelClassName,
  name,
  error,
  label,
  disabled,
  anchor = 'bottom',
}: OriginSelectProps<T>) => {
  const errorMessage = typeof error === 'string' ? error : error?.message;

  const options = items.map((item, itemIndex) => {
    const isSelected = item.id === selectedItem?.id;

    return (
      <ListboxOption
        key={item.id}
        value={item}
        disabled={item.disabled}
        className={cn(
          'flex items-center text-sm text-neutral cursor-pointer px-2 py-2 group', // base
          'not-first:border-t-primary', //
          // focus state is triggered by mouse hover as well, so hover styles are not needed
          'data-focus:bg-secondary data-focus:text-white', // hover and focus
          'data-disabled:opacity-50 data-disabled:cursor-not-allowed', // disabled
          item.listboxOptionClassName,
        )}
      >
        {item.contentGenerator ? (
          item.contentGenerator(item, isSelected)
        ) : (
          <>
            <CheckIcon
              className={cn(
                'w-4 h-4 stroke-4 shrink-0',
                !isSelected && 'opacity-0', // don't show unless selected
                'group-data-focus:text-foreground', // focus
                // 'group-hover:text-white', // hover
              )}
            />
            &nbsp;&nbsp;
            <span className="shrink truncate">{item.content}</span>
          </>
        )}
      </ListboxOption>
    );
  });

  return (
    <Field // this wrapper is needed to associate the label with the button for forms
      className={cn('OriginSelect flex flex-col', className)}
      disabled={disabled}
    >
      {label && (
        <Label className={cn('text-sm text-neutral', labelClassName)}>
          {label}
        </Label>
      )}
      <Listbox
        value={selectedItem || null}
        onChange={setSelectedItem}
        name={name}
      >
        <ListboxButton
          className={cn(
            'flex items-center px-2 py-2 min-w-[64px]', // flex, size and spacing
            'text-sm bg-background', // basics
            'rounded border border-neutral-300', // border
            'focus:outline-2 focus:outline-secondary focus:z-100', // focus
            'data-open:rounded-t data-open:rounded-b-none data-open:border-secondary data-open:ring-secondary', // when options are open...
            error ? 'border-danger' : '',
            buttonClassName,
          )}
        >
          {buttonContentGenerator ? (
            buttonContentGenerator(selectedItem, errorMessage)
          ) : (
            <>
              <div className="flex grow">
                {selectedItem?.content || placeholder}
              </div>
              &nbsp;
              {errorMessage ? (
                <OriginInputErrorPopover error={errorMessage} />
              ) : (
                <ChevronDownIcon className="w-4 h-4" />
              )}
            </>
          )}
        </ListboxButton>
        <ListboxOptions
          anchor={anchor} // using "anchor" portals and uses position:fixed by default
          className={cn(
            'flex flex-col bg-background shadow-md z-10', // basics
            'border-l border-r border-b border-neutral-300 rounded-b', // border
            'min-w-(--button-width)', // set width via Headless-exposed CSS variable
            'focus:outline-secondary', // focus
          )}
        >
          {options}
        </ListboxOptions>
      </Listbox>
    </Field>
  );
};
