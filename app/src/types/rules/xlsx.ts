import { makeAutoObservable } from 'mobx';
import { v4 as randomUUID } from 'uuid';

import { XlsxShare } from '@/types/shares/xlsx';

import { StructuredRuleActionType } from './structured';

export const XlsxRedactOperations = {
  RANGE: 'RANGE',
  VALUE: 'VALUE',
  TEXT_COLOR: 'TEXT_COLOR',
  BG_COLOR: 'BG_COLOR',
  COLUMN: 'COLUMN',
  ROW: 'ROW',
};

export const XlsxExcludeOperations = {
  COLUMN: 'COLUMN',
  ROW: 'ROW',
};

/*
 * Actions
 */

export interface XlsxRuleActionDto {
  actionType: StructuredRuleActionType;
  operation?: string | null;
  value?: string | null;
}

/*
 * Rules
 */

export interface XlsxRuleDto {
  actions: XlsxRuleActionDto[];
  pageCondition: {
    sheetName?: string;
    includeFormulas?: boolean;
    nonEmptyValueRedact?: boolean;
  };
}

const DEFAULT_XLSX_DTO: XlsxRuleDto = {
  actions: [],
  pageCondition: {
    sheetName: undefined,
    includeFormulas: false,
    nonEmptyValueRedact: true,
  },
};

const DEFAULT_XLSX_ACTION_DTO: XlsxRuleActionDto = {
  actionType: StructuredRuleActionType.REDACT,
  operation: XlsxRedactOperations.VALUE,
  value: null,
};

export class XlsxRule {
  share: XlsxShare;
  id: string = randomUUID();
  actions: XlsxRuleActionDto[] = DEFAULT_XLSX_DTO.actions;
  sheetName: string | undefined = DEFAULT_XLSX_DTO.pageCondition.sheetName;
  includeFormulas: boolean = !!DEFAULT_XLSX_DTO.pageCondition.includeFormulas;
  nonEmptyValueRedact: boolean =
    !!DEFAULT_XLSX_DTO.pageCondition.nonEmptyValueRedact;

  constructor(
    share: XlsxShare,
    dtoOrSheetName?: XlsxRuleDto | string | undefined,
  ) {
    this.share = share;
    if (typeof dtoOrSheetName === 'object') {
      this.setValuesFromDto(dtoOrSheetName);
    } else {
      this.sheetName = dtoOrSheetName;
    }

    makeAutoObservable(this);
  }

  private setValuesFromDto(dto: XlsxRuleDto) {
    this.actions = dto.actions;
    this.sheetName = dto.pageCondition.sheetName;
    this.includeFormulas = dto.pageCondition.includeFormulas ?? false;
    this.nonEmptyValueRedact = dto.pageCondition.nonEmptyValueRedact ?? true;
  }

  get dto() {
    return {
      actions: this.actions,
      pageCondition: {
        sheetName: this.sheetName,
        includeFormulas: this.includeFormulas,
        nonEmptyValueRedact: this.nonEmptyValueRedact,
      },
    };
  }

  setSheetName(sheetName: string | undefined) {
    this.sheetName = sheetName;
    this.share.debouncedExecutePreview();
  }

  setIncludeFormulas(includeFormulas: boolean) {
    this.includeFormulas = includeFormulas;
    this.share.debouncedExecutePreview();
  }

  setNonEmptyValueRedact(nonEmptyValueRedact: boolean) {
    this.nonEmptyValueRedact = nonEmptyValueRedact;
    this.share.debouncedExecutePreview();
  }

  addAction(action: XlsxRuleActionDto = DEFAULT_XLSX_ACTION_DTO) {
    this.actions = [...this.dto.actions, action];
    this.share.debouncedExecutePreview();
  }

  removeAction(actionIndex: number) {
    this.actions = this.actions.filter((_, i) => i !== actionIndex);
    this.share.debouncedExecutePreview();
  }

  editAction(actionIndex: number, action: XlsxRuleActionDto) {
    this.actions = this.actions.map((a, i) => (i === actionIndex ? action : a));
    this.share.debouncedExecutePreview();
  }

  delete() {
    this.share.deleteRule(this.id);
    this.share.debouncedExecutePreview();
  }
}
