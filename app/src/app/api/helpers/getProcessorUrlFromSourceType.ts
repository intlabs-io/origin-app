import { SourceType } from '@/types';

export const getProcessorUrlFromSourceType = (sourceType: string) => {
  switch (sourceType) {
    case SourceType.DOCX: {
      const base = process.env.ORIGIN_PDF_BASE_URL;
      if (!base) throw new Error('Missing env ORIGIN_PDF_BASE_URL.');
      return `${base}/docx`;
    }
    case SourceType.PPTX: {
      const base = process.env.ORIGIN_PDF_BASE_URL;
      if (!base) throw new Error('Missing env ORIGIN_PDF_BASE_URL.');
      return `${base}/pptx`;
    }
    case SourceType.PDF: {
      const base = process.env.ORIGIN_PDF_BASE_URL;
      if (!base) throw new Error('Missing env ORIGIN_PDF_BASE_URL.');
      return `${base}/pdf`;
    }

    case SourceType.CSV:
    case SourceType.JSON:
    case SourceType.JSONL: {
      const base = process.env.ORIGIN_JSON_BASE_URL;
      if (!base) throw new Error('Missing env ORIGIN_JSON_BASE_URL.');
      return base;
    }
    case SourceType.XLSX: {
      const base = process.env.ORIGIN_XLSX_BASE_URL;
      if (!base) throw new Error('Missing env ORIGIN_XLSX_BASE_URL.');
      return base;
    }
    default:
      throw new Error(
        `Could not determine processorUrl for sourceType: ${sourceType}`,
      );
  }
};
