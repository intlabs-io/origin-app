import { Location } from '@/types/location';

export type Document = {
  title: string;
  snippet: string;
};

export enum PolicyType {
  LEGISLATION = 'LEGISLATION',
  COMPANY_POLICY = 'COMPANY_POLICY',
}

export enum PolicyStatus {
  Pending = 'PENDING',
  DoneError = 'DONE:ERROR',
  DoneSuccess = 'DONE:SUCCESS',
  Reviewed = 'REVIEWED',
}

export type Policy = {
  id: string;
  name: string;
  source?: string;
  status?: PolicyStatus;
  type?: PolicyType;
  location?: Location;
  documents?: Document[];
};
