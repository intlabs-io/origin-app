'use server';

import {
  AutocompleteRequest,
  AutocompleteResponse,
} from '@/types/google-places';

export default async function fetchLocations(
  input: string,
): Promise<AutocompleteResponse | null> {
  if (!input.trim()) {
    return { suggestions: [] };
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    console.error('Google Maps API key is not configured');
    return null;
  }

  const requestBody: AutocompleteRequest = {
    input,
    includedPrimaryTypes: ['(regions)'],
    // Add language preference for better results
    languageCode: 'en',
  };

  try {
    const response = await fetch(
      'https://places.googleapis.com/v1/places:autocomplete',
      {
        method: 'POST',
        body: JSON.stringify(requestBody),
        headers: {
          'Content-Type': 'application/json',
          // Field mask to optimize response and reduce costs
          'X-Goog-FieldMask':
            'suggestions.placePrediction.place,suggestions.placePrediction.placeId,suggestions.placePrediction.text,suggestions.placePrediction.types',
          'X-Goog-Api-Key': apiKey,
        },
      },
    );

    if (!response.ok) {
      console.error(
        `Google Places API error: ${response.status} ${response.statusText}`,
      );
      return null;
    }

    const data: AutocompleteResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch locations:', error);
    return null;
  }
}
