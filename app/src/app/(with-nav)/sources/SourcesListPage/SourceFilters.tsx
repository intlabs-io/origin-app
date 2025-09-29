'use client';

import { RefreshCcwIcon } from 'lucide-react';
import React, { useEffect } from 'react';

import { OriginButton } from '@/components/atoms/OriginButton';
import {
  OriginSelect,
  getSelectItemForStringable,
} from '@/components/atoms/OriginSelect';
import { SourceMinFragment } from '@/lib/graphql/sdk';
import { SourceType } from '@/types';

enum NameRange {
  AZ = 'A-Z',
  ZA = 'Z-A',
}

// enum SharedWithEnum {
// }

enum DateModifiedChoice {
  Newest = 'Newest',
  Oldest = 'Oldest',
}

const isNameRange = (value: unknown): value is NameRange => {
  return Object.values(NameRange).includes(value as NameRange);
};

const isDataType = (value: unknown): value is SourceType => {
  return Object.values(SourceType).includes(value as SourceType);
};

const isDateModifiedChoice = (value: unknown): value is DateModifiedChoice => {
  return Object.values(DateModifiedChoice).includes(
    value as DateModifiedChoice,
  );
};

export default function SourceFilters({
  sources,
  didFilterSources,
}: {
  sources: SourceMinFragment[];
  didFilterSources: (filteredSources: SourceMinFragment[]) => void;
}) {
  const [type, setType] = React.useState<SourceType | undefined>(undefined);
  const [name, setName] = React.useState<NameRange | undefined>(undefined);
  const [dateModified, setDateModified] = React.useState<
    DateModifiedChoice | undefined
  >(undefined);

  // Apply filters
  useEffect(() => {
    if (!sources) return;
    let filteredSources = [...sources];

    if (type) {
      filteredSources = filteredSources.filter(
        (source) => source.type === type,
      );
    }
    if (name) {
      filteredSources = filteredSources.sort((a, b) => {
        if (name === NameRange.AZ) {
          return a.name.localeCompare(b.name);
        } else {
          return b.name.localeCompare(a.name);
        }
      });
    }
    if (dateModified) {
      filteredSources = filteredSources.sort((a, b) => {
        const dateA = new Date(a.created_at ?? '').getTime();
        const dateB = new Date(b.created_at ?? '').getTime();
        if (dateModified === DateModifiedChoice.Newest) {
          return dateB - dateA;
        } else {
          return dateA - dateB;
        }
      });
    }

    didFilterSources(filteredSources);
  }, [type, name, dateModified, sources, didFilterSources]);

  const resetFilters = () => {
    setType(undefined);
    setName(undefined);
    // setSharedWith('');
    setDateModified(undefined);
    didFilterSources(sources);
  };

  return (
    <div className="flex gap-x-2 items-center">
      <OriginButton
        buttonStyle="small-circle"
        title="Reset Filters"
        onClick={resetFilters}
      >
        <RefreshCcwIcon />
      </OriginButton>
      <OriginSelect
        items={Object.values(SourceType).map(getSelectItemForStringable)}
        selectedItem={type ? getSelectItemForStringable(type) : undefined}
        placeholder="Data Type"
        setSelectedItem={(item) => {
          const value = item?.value;
          if (!isDataType(value)) return;
          setType(value);
        }}
      />

      <OriginSelect
        items={Object.values(NameRange).map(getSelectItemForStringable)}
        selectedItem={name ? getSelectItemForStringable(name) : undefined}
        placeholder="Name"
        setSelectedItem={(item) => {
          const value = item?.value;
          if (!isNameRange(value)) return;
          setName(value);
        }}
      />

      <OriginSelect
        items={Object.values(DateModifiedChoice).map(
          getSelectItemForStringable,
        )}
        selectedItem={
          dateModified ? getSelectItemForStringable(dateModified) : undefined
        }
        placeholder="Date Modified"
        setSelectedItem={(item) => {
          const value = item?.value;
          if (!isDateModifiedChoice(value)) return;
          setDateModified(value);
        }}
      />
    </div>
  );
}
