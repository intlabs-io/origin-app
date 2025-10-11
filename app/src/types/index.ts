export enum SourceType {
  JSON = 'JSON',
  JSONL = 'JSONL',
  CSV = 'CSV',
  SQL = 'SQL',
  PDF = 'PDF',
  XLSX = 'XLSX',
  DOCX = 'DOCX',
  PPTX = 'PPTX',
}

export enum StorageType {
  S3 = 'S3',
  FILE = 'FILE',
  RDB = 'RDB',
  REST = 'REST',
  GOOGLEDRIVE = 'GOOGLEDRIVE',
  ONEDRIVE = 'ONEDRIVE',
}

export type Falsy = undefined | null | false | 0;

export enum ComparisonKeys {
  EQ = 'EQ',
  NE = 'NE',
  GT = 'GT',
  GTE = 'GTE',
  LT = 'LT',
  LTE = 'LTE',
  EXISTS = 'EXISTS',
}

export enum CredentialType {
  S3 = 'S3',
  RDB = 'RDB',
  REST = 'REST',
}

export enum TimeOperators {
  BEFORE = 'before',
  AFTER = 'after',
}

export enum TimeConstants {
  NOW = 'now',
  LAST_HOUR = 'last hour',
  LAST_DAY = 'last day',
  LAST_WEEK = 'last week',
  LAST_MONTH = 'last month',
  LAST_YEAR = 'last year',
  NEXT_HOUR = 'next hour',
  NEXT_DAY = 'next day',
  NEXT_WEEK = 'next week',
  NEXT_MONTH = 'next month',
  NEXT_YEAR = 'next year',
}

export function isStringArray(obj: unknown): obj is string[] {
  return Array.isArray(obj) && obj.every((o) => typeof o === 'string');
}
