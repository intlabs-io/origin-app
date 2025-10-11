'use client';

import { BadgeCheckIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';

import { OriginButton, SmallXButton } from '@/components/atoms/OriginButton';
import {
  IOriginComboboxItem,
  OriginCombobox,
} from '@/components/atoms/OriginCombobox';
import getError from '@/lib/utils/getError';
import { getLocationFromPlaceId } from '@/lib/utils/getLocationFromPlaceId';
import { logger } from '@/lib/utils/logger';
import type { Location } from '@/types/location';

interface IShareModalLocationSeachResult {
  name: string;
  googlePlaceId: string;
}

const getLocationsBySearch = async (
  search: string,
): Promise<IShareModalLocationSeachResult[]> => {
  const response = await fetch('/api/location/autoComplete/' + search, {
    method: 'POST',
  });
  if (!response.ok) {
    throw new Error(`Autocomplete failed: ${response.status}`);
  }
  const data = await response.json();
  const typedData = data as {
    suggestions: {
      placePrediction: {
        placeId: string;
        types: string[];
        text: { text: string };
      };
    }[];
  };
  return typedData.suggestions.map((suggestion) => ({
    googlePlaceId: suggestion.placePrediction.placeId,
    name: suggestion.placePrediction.text.text,
  }));
};

export const ShareModalLocation = ({
  location,
  setLocation,
}: {
  location: Location | undefined;
  setLocation: (location: Location | undefined) => unknown;
}) => {
  const [comboboxQuery, setComboboxQuery] = useState<string>('');

  const [searchResults, setSearchResults] = useState<
    IShareModalLocationSeachResult[] | undefined
  >(undefined);

  const [selectedItem, setSelectedItem] = useState<
    IOriginComboboxItem<IShareModalLocationSeachResult> | undefined
  >(undefined);

  useEffect(() => {
    const controller = new AbortController();
    const h = setTimeout(async () => {
      try {
        if (comboboxQuery.trim().length < 2) {
          setSearchResults([]);
          return;
        }
        const results = await getLocationsBySearch(comboboxQuery);
        setSearchResults(results);
      } catch (err) {
        const message = getError(err).message;
        toast.error(message);
        logger.error(message);
      }
    }, 300);
    return () => {
      controller.abort();
      clearTimeout(h);
    };
  }, [comboboxQuery]);

  const comboBoxItems = useMemo(
    () =>
      (searchResults || []).map((l) => ({
        id: l.googlePlaceId,
        name: l.name,
        value: l,
      })),
    [searchResults],
  );

  const getLocationAndSet = async (
    searchResult: IShareModalLocationSeachResult,
  ) => {
    try {
      const location = await getLocationFromPlaceId(searchResult.googlePlaceId);
      if (!location) {
        throw new Error('Location came back null from googlePlaceIdToLocation');
      }
      setLocation(location);
      setSelectedItem(undefined);
      setComboboxQuery('');
      setSearchResults(undefined);
    } catch (e) {
      logger.error(`ShareModalLocation.getLocationAndSet: ${getError(e)}`);
      toast.error('Failed to get location from search result.');
    }
  };

  const comboBox = (
    <OriginCombobox
      query={comboboxQuery}
      setQuery={setComboboxQuery}
      items={comboBoxItems}
      selectedItem={selectedItem}
      setSelectedItem={setSelectedItem}
      className="flex-grow"
      onKeyDown={(event) => {
        if (event.key === 'Enter' && selectedItem) {
          getLocationAndSet(selectedItem.value);
        }
      }}
      badgeIcon={
        selectedItem ? (
          <BadgeCheckIcon className="fill-green-500 w-6 h-6" />
        ) : null
      }
    />
  );

  const currentlySetLocationContent = location ? (
    <div className="flex flex-col text-md mb-4">
      <span className="text-neutral text-sm">
        Share is restricted by location. Allow access only in:
      </span>
      <div className="flex items-center group">
        <span>
          {location.subRegion ? `${location.subRegion.longName}, ` : ''}
          {location.region.longName}
        </span>
        <SmallXButton
          className="ml-1 opacity-0 group-hover:opacity-100"
          onClick={() => setLocation(undefined)}
        />
      </div>
    </div>
  ) : null;

  return (
    <div className="flex flex-col">
      {currentlySetLocationContent}
      <span className="text-sm text-neutral">Restrict share to new locale</span>
      <div className="flex items-center gap-2">
        {comboBox}
        <OriginButton
          disabled={!selectedItem}
          onClick={() => {
            if (selectedItem) getLocationAndSet(selectedItem?.value);
          }}
          className="ml-2 btn btn-primary items-center"
        >
          Set
        </OriginButton>
      </div>
    </div>
  );
};
