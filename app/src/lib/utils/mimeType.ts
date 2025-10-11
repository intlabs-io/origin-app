import { SourceType } from '@/types';

// GOOGLE DRIVE, openXML MIME type constants
const JSON_MIME_TYPE = 'application/json';
const JSONL_MIME_TYPE = 'application/x-ndjson';
const CSV_MIME_TYPE = 'text/csv';
const SQL_MIME_TYPE = 'application/x-sql'; // Adjusted MIME type for SQL
const PDF_MIME_TYPE = 'application/pdf';
const XLSX_MIME_TYPE = 'application/vnd.ms-excel';
const DOCX_MIME_TYPE =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const PPTX_MIME_TYPE =
  'application/vnd.openxmlformats-officedocument.presentationml.presentation';
// MICROSOFT, MICROSOFT MIME TYPES
const MICROSOFT_DOCX_MIME_TYPE =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const MICROSOFT_PPTX_MIME_TYPE =
  'application/vnd.openxmlformats-officedocument.presentationml.presentation';
const MICROSOFT_XLSX_MIME_TYPE =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
// GOOGLE DRIVE, GOOGLE MIME TYPES
const GOOGLE_JSON_MIME_TYPE = 'application/vnd.google-apps.document';
const GOOGLE_PDF_MIME_TYPE = 'application/vnd.google-apps.file';
const GOOGLE_PPTX_MIME_TYPE = 'application/vnd.google-apps.presentation';
const GOOGLE_XLSX_MIME_TYPE = 'application/vnd.google-apps.spreadsheet';

// MAPPERS
export const convertDataTypeToMIMEType = (type: SourceType): string => {
  switch (type) {
    case SourceType.JSON:
      return JSON_MIME_TYPE;
    case SourceType.JSONL:
      return JSONL_MIME_TYPE;
    case SourceType.CSV:
      return CSV_MIME_TYPE;
    case SourceType.SQL:
      return SQL_MIME_TYPE;
    case SourceType.PDF:
      return PDF_MIME_TYPE;
    case SourceType.XLSX:
      return XLSX_MIME_TYPE;
    case SourceType.DOCX:
      return DOCX_MIME_TYPE;
    case SourceType.PPTX:
      return PPTX_MIME_TYPE;
    default:
      throw new Error('Unknown data type');
  }
};

export const convertMIMETypeToDataType = (
  mimeType: string | undefined,
  name: string,
): SourceType => {
  // manual check for jsonl files
  if (name?.toLowerCase()?.includes('jsonl')) return SourceType.JSONL;
  switch (mimeType) {
    case JSON_MIME_TYPE:
    case GOOGLE_JSON_MIME_TYPE:
      return SourceType.JSON;
    case JSONL_MIME_TYPE:
      return SourceType.JSONL;
    case CSV_MIME_TYPE:
      return SourceType.CSV;
    case SQL_MIME_TYPE:
      return SourceType.SQL;
    case PDF_MIME_TYPE:
    case GOOGLE_PDF_MIME_TYPE:
      return SourceType.PDF;
    case MICROSOFT_XLSX_MIME_TYPE:
    case XLSX_MIME_TYPE:
    case GOOGLE_XLSX_MIME_TYPE:
      if (name?.toLowerCase()?.includes('csv')) return SourceType.CSV;
      return SourceType.XLSX;
    case DOCX_MIME_TYPE:
    case MICROSOFT_DOCX_MIME_TYPE:
      return SourceType.DOCX;
    case PPTX_MIME_TYPE:
    case MICROSOFT_PPTX_MIME_TYPE:
    case GOOGLE_PPTX_MIME_TYPE:
      return SourceType.PPTX;
    default:
      throw new Error('Unknown MIME type');
  }
};
