// Google Places API v1 Autocomplete Types
// Based on: https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places/autocomplete

export interface FormattableText {
  /** The formatted text, as a string. */
  text: string;
  /**
   * A list of string ranges identifying parts of the text to be highlighted.
   * Each range has a startOffset and an endOffset.
   */
  matches?: Array<{
    startOffset?: number;
    endOffset?: number;
  }>;
}

export interface StructuredFormat {
  /** Contains the main text of a prediction. */
  mainText: FormattableText;
  /**
   * Contains the secondary text of a prediction.
   * This is usually the location or address.
   */
  secondaryText?: FormattableText;
}

export interface PlacePrediction {
  /** The resource name of the suggested place. */
  place?: string;
  /** The unique identifier of the suggested place. */
  placeId: string;
  /** Contains the human-readable name for the returned result. */
  text: FormattableText;
  /**
   * A breakdown of the prediction into a main and secondary text,
   * each referring to a specific part of the text.
   */
  structuredFormat?: StructuredFormat;
  /**
   * Contains an array of types that apply to this place.
   * For example: ["country", "political"] or ["locality", "political"].
   */
  types?: string[];
  /**
   * The straight-line distance in meters from the origin.
   * This field is only returned for requests made with an origin.
   */
  distanceMeters?: number;
}

export interface QueryPrediction {
  /** Contains the description of the query prediction. */
  text: FormattableText;
  /**
   * A breakdown of the query prediction into a main and secondary text,
   * each referring to a specific part of the text.
   */
  structuredFormat?: StructuredFormat;
}

export interface AutocompleteSuggestion {
  /** A prediction for a place. */
  placePrediction?: PlacePrediction;
  /** A prediction for a query. */
  queryPrediction?: QueryPrediction;
}

export interface AutocompleteResponse {
  /** Contains an array of predictions. */
  suggestions: AutocompleteSuggestion[];
}

// Location bias/restriction types
export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface Circle {
  center: LatLng;
  radius: number;
}

export interface Rectangle {
  low: LatLng;
  high: LatLng;
}

export interface LocationBias {
  rectangle?: Rectangle;
  circle?: Circle;
}

export interface LocationRestriction {
  rectangle?: Rectangle;
  circle?: Circle;
}

// Request parameters
export interface AutocompleteRequest {
  /** Required. The text string to search for. */
  input: string;
  /**
   * Optional. Bias results toward a specified location.
   * Results will still be returned from other locations if they are more relevant.
   */
  locationBias?: LocationBias;
  /**
   * Optional. Restrict results to a specified location.
   * Results outside this location will not be returned.
   */
  locationRestriction?: LocationRestriction;
  /**
   * Optional. Filter results to include only certain place types.
   * For example: ["establishment"] or ["(regions)"]
   */
  includedPrimaryTypes?: string[];
  /**
   * Optional. Filter results to include only places in specified regions.
   * For example: ["US", "CA"]
   */
  includedRegionCodes?: string[];
  /**
   * Optional. The language in which to return results.
   * For example: "en" for English, "es" for Spanish.
   */
  languageCode?: string;
  /**
   * Optional. The region code, specified as a CLDR two-character region code.
   * For example: "US" for United States, "GB" for United Kingdom.
   */
  regionCode?: string;
  /**
   * Optional. The origin point from which to calculate geodesic distance
   * to the destination (returned as distanceMeters).
   */
  origin?: LatLng;
  /**
   * Optional. A zero-based Unicode character offset indicating the cursor position in input.
   * The cursor position may affect what predictions are returned.
   */
  inputOffset?: number;
  /**
   * Optional. If true, the response includes both place and query predictions.
   * If false (default), the response includes only place predictions.
   */
  includeQueryPredictions?: boolean;
  /**
   * Optional. A unique identifier for an Autocomplete session for billing purposes.
   * Must be a UUID (with hyphens).
   */
  sessionToken?: string;
  /**
   * Optional. Include pure service area businesses if set to true.
   * Pure service area businesses are businesses that serve customers at their locations
   * but do not have a physical storefront.
   */
  includePureServiceAreaBusinesses?: boolean;
}
