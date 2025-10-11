'use client';

import { Check } from 'lucide-react';
import { useMemo, useState } from 'react';

import debounce from '@/lib/utils/debounce';
import { IMinimal } from '@/types/common';
import { AutocompleteSuggestion } from '@/types/google-places';

import { IOriginComboboxItem, OriginCombobox } from '../OriginCombobox';
import fetchLocations from './action';

const sleep = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

const getLocationsBySearch = async (search: string): Promise<IMinimal[]> => {
  await sleep(1000);
  const response = await fetchLocations(search);
  if (!response?.suggestions) return [];

  return response.suggestions
    .filter(
      (
        suggestion: AutocompleteSuggestion,
      ): suggestion is AutocompleteSuggestion & {
        placePrediction: NonNullable<AutocompleteSuggestion['placePrediction']>;
      } => suggestion.placePrediction != null,
    )
    .map((suggestion) => ({
      id: suggestion.placePrediction.placeId,
      name: suggestion.placePrediction.text.text,
    }));
};

const LocationInput = ({
  className,
  value,
  setLocationId,
}: {
  className?: string;
  value?: string;
  setLocationId?: (id: string) => void;
}) => {
  const [query, setQuery] = useState(value || '');
  const [selectedLocation, setSelectedLocation] = useState<
    IOriginComboboxItem<IMinimal> | undefined
  >(undefined);
  const [locationSearchResults, setLocationSearchResults] = useState<
    IOriginComboboxItem<IMinimal>[]
  >([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const debouncedSearch = useMemo(
    () =>
      debounce(async (search: string) => {
        const locations = await getLocationsBySearch(search);
        const comboboxItems: IOriginComboboxItem<IMinimal>[] = locations.map(
          (location) => ({
            id: location.id,
            name: location.name,
            value: location,
          }),
        );
        setLocationSearchResults(comboboxItems);
        setIsLoading(false);
      }, 500),
    [],
  );

  return (
    <div className={`flex flex-col ${className}`}>
      <OriginCombobox
        items={locationSearchResults}
        query={query}
        setQuery={(newQuery) => {
          if (newQuery !== query) {
            setQuery(newQuery); // update query value
            setSelectedLocation(undefined); // clear selected location
            if (setLocationId) setLocationId(''); // clear locationId
            setIsLoading(true); // start loading spinner
            debouncedSearch(newQuery); // kick off new search with the new value
          }
        }}
        selectedItem={selectedLocation}
        setSelectedItem={(item) => {
          setSelectedLocation(item); // track selected location
          if (setLocationId) setLocationId(item?.value.id || ''); // set locationId
          setIsLoading(false); // hide loading spinner
          setTimeout(() => setLocationSearchResults([]), 300); // clear search results after animation, so dropdown doesn't show stale results
        }}
        inputClassName="border-2 rounded-md p-2"
        badgeIcon={
          !isLoading && !!selectedLocation ? (
            <Check className="w-4 h-4" />
          ) : undefined
        }
      />
      <input
        type="hidden"
        name="locationId"
        value={selectedLocation?.value.id || ''}
      />
    </div>
  );
};

export default LocationInput;
