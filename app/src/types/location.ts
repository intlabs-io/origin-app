export type Location = {
  region: {
    shortName: string;
    longName: string;
    code: string;
  };
  subRegion?: {
    shortName?: string;
    longName?: string;
  };
  name?: string;
  googlePlaceId?: string;
};

export function isLocation(value: unknown): value is Location {
  if (typeof value !== 'object' || value === null) return false;

  const obj = value as Record<string, unknown>;

  const region = obj.region;
  if (
    typeof region !== 'object' ||
    region === null ||
    typeof (region as { shortName: unknown }).shortName !== 'string' ||
    typeof (region as { longName: unknown }).longName !== 'string' ||
    typeof (region as { code: unknown }).code !== 'string'
  ) {
    return false;
  }

  const subRegion = obj.subRegion;
  if (
    subRegion !== undefined &&
    (typeof subRegion !== 'object' ||
      subRegion === null ||
      ('shortName' in subRegion &&
        typeof (subRegion as { shortName: unknown }).shortName !== 'string') ||
      ('longName' in subRegion &&
        typeof (subRegion as { longName: unknown }).longName !== 'string'))
  ) {
    return false;
  }

  return !(
    ('name' in obj && typeof obj.name !== 'string') ||
    ('googlePlaceId' in obj && typeof obj.googlePlaceId !== 'string')
  );
}

export type LocationInputProps = {
  name: string;
  googlePlaceId: string;
};
