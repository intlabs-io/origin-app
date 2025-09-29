import { SourceType } from '@/types';

// GOOGLE DRIVE, openXML MIME type constants
const JSON_MIME_TYPE = 'application/json';
const JSONL_MIME_TYPE = 'application/jsonl';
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

export const getSourceTypeFromMimeType = (
  mimeType: string,
): SourceType | undefined => {
  switch (mimeType) {
    case JSON_MIME_TYPE:
    case GOOGLE_JSON_MIME_TYPE:
      return SourceType.JSON;
    case CSV_MIME_TYPE:
      return SourceType.CSV;
    case JSONL_MIME_TYPE:
      return SourceType.JSONL;
    case SQL_MIME_TYPE:
      return SourceType.SQL;
    case PDF_MIME_TYPE:
    case GOOGLE_PDF_MIME_TYPE:
      return SourceType.PDF;
    case MICROSOFT_XLSX_MIME_TYPE:
    case XLSX_MIME_TYPE:
    case GOOGLE_XLSX_MIME_TYPE:
      return SourceType.XLSX;
    case DOCX_MIME_TYPE:
    case MICROSOFT_DOCX_MIME_TYPE:
      return SourceType.DOCX;
    case PPTX_MIME_TYPE:
    case MICROSOFT_PPTX_MIME_TYPE:
    case GOOGLE_PPTX_MIME_TYPE:
      return SourceType.PPTX;
    default:
      return undefined;
  }
};
