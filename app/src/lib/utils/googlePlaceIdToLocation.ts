'use server';

import countryCodeLookup from 'country-code-lookup';

import { Location } from '@/types/location';

import getError from './getError';

export default async function googlePlaceIdToLocation(
  placeId: string,
): Promise<Location | null> {
  const response = await fetch(
    `https://places.googleapis.com/v1/places/${placeId}`,
    {
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-FieldMask': 'addressComponents,formattedAddress',
        'X-Goog-Api-Key': process.env.GOOGLE_MAPS_API_KEY as string,
      },
    },
  );
  if (!response.ok) return null;
  const data = await response.json();
  const result: Location = {
    googlePlaceId: placeId,
    name: data?.formattedAddress,
    region: {
      shortName: '',
      longName: '',
      code: '',
    },
  };
  data?.addressComponents?.forEach(
    (component: { types: string[]; shortText: string; longText: string }) => {
      if (component.types.includes('country')) {
        result.region.shortName = component.shortText;
        result.region.longName = component.longText;
        try {
          result.region.code =
            countryCodeLookup.byIso(component.shortText)?.isoNo || '';
        } catch (e) {
          console.error('updateAdminInfo:', getError(e).message);
        }
      } else if (component.types.includes('administrative_area_level_1')) {
        result.subRegion = result.subRegion || { shortName: '', longName: '' };
        result.subRegion.shortName = component.shortText;
        result.subRegion.longName = component.longText;
      }
    },
  );

  return result;
}
