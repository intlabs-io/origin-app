'use client';

import { makeAutoObservable } from 'mobx';
import { CSSProperties } from 'react';
import { toast } from 'react-toastify';

import {
  JsonObject,
  JsonValue,
  ShareFragment,
  SourceFragment,
  isJsonObject,
  isJsonValue,
} from '@/lib/graphql/sdk';
import debounce from '@/lib/utils/debounce';
import { isXlsxRuleDto } from '@/types/rules/generated-typeguards';
import { XlsxRule } from '@/types/rules/xlsx';

import { TransformError, makePreview } from '.';
import { isStringArray } from '..';

export interface XlsxSheetMinimal {
  sheetName: string;
  sheetTabColor?: string;
}

export function isSheetMinimal(obj: unknown): obj is XlsxSheetMinimal {
  return (
    isJsonObject(obj) &&
    typeof obj.sheetName === 'string' &&
    (typeof obj.sheetTabColor === 'undefined' ||
      typeof obj.sheetTabColor === 'string')
  );
}

export function isSheet(obj: unknown): obj is XlsxSheet {
  return (
    isJsonObject(obj) &&
    typeof obj.sheetName === 'string' &&
    (typeof obj.sheetTabColor === 'undefined' ||
      typeof obj.sheetTabColor === 'string') &&
    Array.isArray(obj.cells) // ideally this would be typeguarded more
  );
}

export function isSheetMinimalArray(obj: unknown): obj is XlsxSheetMinimal[] {
  return Array.isArray(obj) && obj.every(isSheetMinimal);
}

export interface XlsxSheet extends XlsxSheetMinimal {
  cells: XlsxCell[][];
}

export interface XlsxCellStyle {
  Border?: {
    Type: string;
    Color: string;
    Style: string | number;
  }[];
  Fill?: {
    Color?: string[];
  };
  Font?: {
    Color?: string;
    Family?: string;
    Bold?: boolean;
    Italic?: boolean;
    Size?: number;
    Strike?: boolean;
  };
  Alignment?: {
    Horizontal?: CSSProperties['textAlign'];
  };
}

export interface XlsxCell {
  value: string;
  style?: XlsxCellStyle;
}

export class XlsxShare {
  shareFragment: ShareFragment | undefined;
  previewId: string | undefined;
  previewFileUrl: string | undefined = undefined;
  sourceFragment: SourceFragment;
  // Unredacted and stringified version of the preview data
  dataForSensitiveAnalysis: string | undefined = undefined;
  sheetMinimals: XlsxSheetMinimal[] | undefined = undefined;
  transformError: TransformError | undefined = undefined;
  textColors: string[] = [];
  bgColors: string[] = [];
  isLoadingPreview: boolean = false;
  totalPages: number = 0;
  activeSheet: XlsxSheet | undefined = undefined;

  private _rules: XlsxRule[] = [];

  private mostRecentExecuteRequest: number = 0;

  constructor({
    sourceFragment,
    shareFragment,
    defaultTransformConfigOverride,
  }: {
    shareFragment?: ShareFragment;
    sourceFragment: SourceFragment;
    defaultTransformConfigOverride?: JsonValue;
  }) {
    makeAutoObservable(this);
    this.sourceFragment = sourceFragment;
    this.shareFragment = shareFragment;

    if (
      isJsonObject(sourceFragment.storage_connection_info) &&
      isJsonObject(sourceFragment.storage_connection_info.attributes)
    ) {
      this.setAttributes(sourceFragment.storage_connection_info.attributes);
    }
    const transformConfig =
      defaultTransformConfigOverride || shareFragment?.transform_config;

    this._rules = (Array.isArray(transformConfig) ? transformConfig : []).map(
      (r) => {
        if (!isXlsxRuleDto(r)) {
          throw new Error('Invalid rule DTO. Expected XlsxRuleDto.');
        }
        return new XlsxRule(this, r);
      },
    );
    this.initialize();
  }

  private initialize = async () => {
    await this.upsertAndExecutePreview();
  };

  requestSheetChangeByName = async (sheetName: string) => {
    this.dataForSensitiveAnalysis = undefined;
    const requestedIndex =
      this.sheetMinimals?.findIndex((m) => m.sheetName === sheetName) || 0;
    await this.upsertAndExecutePreview(requestedIndex + 1);
  };

  // this type of preview store uses transformConfig.rules,
  // instead of the built-in rules array, but we still keep _rules up to date.
  get rules() {
    return this._rules;
  }

  get activeSheetIndex() {
    const activeIndex = this.sheetMinimals?.findIndex(
      (m) => m.sheetName === this.activeSheet?.sheetName,
    );
    return Math.max(activeIndex || 0, 0);
  }

  addRule = (rule?: XlsxRule) => {
    this.setRules([
      ...this.rules,
      rule || new XlsxRule(this, this.activeSheet?.sheetName),
    ]);
  };

  deleteRule = (id: string) => {
    this.setRules([...this.rules].filter((r) => r.id !== id));
  };

  setRules = (rules: XlsxRule[]) => {
    this._rules = rules;
    this.debouncedExecutePreview();
  };

  setAttributes(attributes: JsonObject) {
    if (isSheetMinimalArray(attributes.sheetMinimals)) {
      this.sheetMinimals = attributes.sheetMinimals;
    }

    if (isStringArray(attributes.textColors)) {
      this.textColors = attributes.textColors;
    }

    if (isStringArray(attributes.bgColors)) {
      this.bgColors = attributes.bgColors;
    }
  }

  private async upsertAndExecutePreview(page?: number) {
    this.isLoadingPreview = true;
    const requestTimestamp = Date.now();
    this.mostRecentExecuteRequest = requestTimestamp;

    const makePreviewResponse = await makePreview({
      sourceFragment: this.sourceFragment,
      transformConfig: this.serializedRules,
      page: Math.max(page || this.activeSheetIndex + 1, 1),
    });

    if (this.mostRecentExecuteRequest !== requestTimestamp) return;
    if (!makePreviewResponse.ok)
      return toast.error(await makePreviewResponse.json());

    const responseJson = await makePreviewResponse.json();
    const s3Key =
      isJsonObject(responseJson) &&
      typeof responseJson.key === 'string' &&
      responseJson.key;

    if (!s3Key) {
      return toast.error('No s3 key returned in getPreview response.');
    }
    this.previewFileUrl = `/api/s3?key=${s3Key}`;

    const fetchPreviewResponse = await fetch(this.previewFileUrl);

    if (!fetchPreviewResponse.ok) return toast.error('Error fetching preview.');

    const json = await fetchPreviewResponse.json();
    if (!isJsonObject(json))
      return toast.error('Preview response was not json.');

    if (!isSheet(json)) return toast.error('Preview response was invalid.');

    this.activeSheet = json;

    // If the data for sensitive analysis is not set, set it
    if (!this.dataForSensitiveAnalysis) {
      this.dataForSensitiveAnalysis = parseSpreadsheetToCsv(json);
    }

    this.transformError = undefined;
    this.isLoadingPreview = false;
  }

  /* we need to use an arrow function here to bind the
   * context correctly with the debounce, as a result this is the
   * highest scope allowed despite what eslint thinks */
  debouncedExecutePreview = debounce(
    // eslint-disable-next-line unicorn/consistent-function-scoping
    () => this.upsertAndExecutePreview(),
    1000,
  );

  get serializedRules(): JsonValue[] {
    return this._rules
      .map((r) => {
        const strippedDto = JSON.parse(JSON.stringify(r.dto));
        return isJsonValue(strippedDto) ? strippedDto : null;
      })
      .filter(Boolean);
  }
}

export function parseSpreadsheetToCsv(sheet: XlsxSheet): string {
  const csv: string[] = [];

  const csvRows: string[] = [`Sheet Name: ${sheet.sheetName}\n`];
  const header = ['Row'];

  // Some rows are empty so we need to find the row with the most columns
  const maxColumnLength = Math.max(...sheet.cells.map((row) => row.length));

  // Create header row
  for (let colIndex = 0; colIndex < maxColumnLength; colIndex++) {
    // Convert column index to Excel-style column letters
    let colLetter = '';
    for (
      let tempIndex = colIndex;
      tempIndex >= 0;
      tempIndex = Math.floor(tempIndex / 26) - 1
    ) {
      colLetter = String.fromCharCode((tempIndex % 26) + 65) + colLetter;
    }
    header.push(colLetter); // Add column letter to header
  }
  csvRows.push(header.join(','));

  // Create data rows
  for (let rowIndex = 0; rowIndex < sheet?.cells?.length; rowIndex++) {
    const row = sheet.cells[rowIndex];
    // add row number as leftmost cell
    const csvRow = [`${rowIndex + 1}`, ...row.map((cell) => cell.value)];
    csvRows.push(csvRow.join(','));
  }

  csv.push(csvRows.join('\n'));

  return csv.join('\n');
}
