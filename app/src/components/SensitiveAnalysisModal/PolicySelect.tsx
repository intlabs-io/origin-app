/* eslint-disable sonarjs/no-nested-conditional */
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';

import { RowSkeleton } from '@/components/atoms/skeleton';
import { useSwrWithGraphqlSdk } from '@/lib/graphql/hooks';
import { PolicyFragment } from '@/lib/graphql/sdk';

interface SelectProps {
  value: PolicyFragment[];
  parentClass?: string;
  listBoxClass?: string;
  small?: boolean;
  secondary?: boolean;
  disabled?: boolean;
  placeholder?: string;
  setValue: (policies: PolicyFragment[]) => void;
}

export const PolicySelect = ({
  value,
  parentClass,
  listBoxClass,
  secondary = false,
  disabled = false,
  small = false,
  placeholder = 'Select policies...',
  setValue,
}: SelectProps) => {
  const {
    data,
    isLoading: policyLoading,
    error: policyError,
  } = useSwrWithGraphqlSdk('GetPolicies', {});
  const policyItems = data?.origin_policy;

  if (policyLoading) {
    return <RowSkeleton />;
  }

  if (policyError) {
    return (
      <div className="text-danger text-sm p-2">
        Error loading policies. Please try again.
      </div>
    );
  }

  const handleSelectAll = () => {
    setValue(policyItems || []);
  };

  const handleClearAll = () => {
    setValue([]);
  };

  const isAllSelected = policyItems && value.length === policyItems.length;

  const displayText =
    value.length > 0
      ? `${value.length} ${value.length === 1 ? 'policy' : 'policies'} selected`
      : placeholder;

  return (
    <div className={parentClass}>
      <Listbox
        value={value}
        onChange={setValue}
        disabled={disabled}
        multiple
        by="id"
      >
        {({ open }) => (
          <div>
            <ListboxButton
              className={`relative w-full cursor-default rounded-lg py-2 pl-3 pr-10 text-left border focus:outline-none transition-colors duration-200 ${
                small ? 'scale-75 text-sm' : 'sm:text-sm'
              } ${
                secondary
                  ? 'bg-background text-foreground border-neutral-300 focus:ring-neutral-500'
                  : 'bg-primary text-white border-primary focus:ring-primary'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${
                open ? 'ring-1 ring-offset-1' : ''
              }`}
            >
              <span className="block truncate">{displayText}</span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronDownIcon
                  className={`h-5 w-5 transition-transform duration-200 ${
                    secondary ? 'text-neutral-500' : 'text-neutral-300'
                  } ${open ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </span>
            </ListboxButton>

            <ListboxOptions
              className={`absolute z-50 mt-1 max-h-60 overflow-auto rounded-md bg-background py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm ${listBoxClass || ''}`}
              anchor="bottom start"
            >
              {policyItems?.length === 0 ? (
                <div className="px-4 py-2 text-neutral-500 text-center">
                  No policies available
                </div>
              ) : (
                <>
                  {/* Select All / Clear All controls */}
                  {!disabled && policyItems && policyItems.length > 1 && (
                    <div className="px-4 py-2 border-b border-neutral-100">
                      <div className="flex justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleSelectAll();
                          }}
                          disabled={isAllSelected}
                          className="text-xs text-primary hover:text-primary/80 disabled:text-neutral-400 disabled:cursor-not-allowed"
                        >
                          Select All
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleClearAll();
                          }}
                          disabled={value.length === 0}
                          className="text-xs text-neutral-600 hover:text-neutral-800 disabled:text-neutral-400 disabled:cursor-not-allowed"
                        >
                          Clear All
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Policy options */}
                  {policyItems?.map((policy) => (
                    <ListboxOption
                      key={policy.id}
                      value={policy}
                      className="group relative cursor-default select-none py-2 pl-10 pr-4 data-[focus]:bg-neutral-100 data-[selected]:bg-primary/10"
                    >
                      {({ selected }) => (
                        <>
                          <span
                            className={`block truncate ${
                              selected
                                ? 'font-medium text-primary'
                                : 'font-normal text-neutral-900'
                            }`}
                          >
                            {policy.name}
                          </span>
                          {selected && (
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary">
                              <CheckIcon
                                className="h-5 w-5"
                                aria-hidden="true"
                              />
                            </span>
                          )}
                        </>
                      )}
                    </ListboxOption>
                  ))}
                </>
              )}
            </ListboxOptions>
          </div>
        )}
      </Listbox>
    </div>
  );
};
