import countryCodeLookup from 'country-code-lookup';

import { Location } from '@/types/location';

import getError from './getError';
import { logger } from './logger';

export async function getLocationFromPlaceId(
  placeId: string,
): Promise<Location | null> {
  const response = await fetch(`/api/location/placeIdInfo/${placeId}`);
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

  for (const component of data?.addressComponents) {
    if (component.types.includes('country')) {
      result.region.shortName = component.shortText;
      result.region.longName = component.longText;
      try {
        result.region.code =
          countryCodeLookup.byIso(component.shortText)?.isoNo || '';
      } catch (e) {
        logger.error(`updateAdminInfo:, ${getError(e).message}`);
      }
    } else if (component.types.includes('administrative_area_level_1')) {
      result.subRegion = result.subRegion || { shortName: '', longName: '' };
      result.subRegion.shortName = component.shortText;
      result.subRegion.longName = component.longText;
    }
  }

  return result;
}
