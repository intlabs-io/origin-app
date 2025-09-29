import { makeAutoObservable } from 'mobx';
import { v4 as randomUUID } from 'uuid';

import { ComparisonKeys, TimeConstants, TimeOperators } from '@/types';
import { StructuredShare } from '@/types/shares/structured';

// Structured
export enum StructuredRuleActionType {
  REDACT = 'REDACT',
  EXCLUDE = 'EXCLUDE',
}

export interface StructuredRuleActionDto {
  // if this changes, we need to fix or regen the typeguards in generated-typeguards.ts
  actionType: StructuredRuleActionType;
  fieldName?: string | null;
}

export interface StructuredRuleExpression {
  // if this changes, we need to fix or regen the typeguards in generated-typeguards.ts
  operator: ComparisonKeys | TimeOperators;
  fieldName: string;
  value: string | number | boolean | Date | TimeConstants;
}

export interface StructuredRuleDto {
  // if this changes, we need to fix or regen the typeguards in generated-typeguards.ts
  actions: StructuredRuleActionDto[];
  expression: {
    logicalOperator: 'AND' | 'OR';
    expressions: StructuredRuleExpression[] | null;
  } | null;
}

const DEFAULT_STRUCTURED_ACTION_DTO: StructuredRuleActionDto = {
  actionType: StructuredRuleActionType.EXCLUDE,
  fieldName: null,
};

const DEFAULT_STRUCTURED_EXPRESSION: StructuredRuleExpression = {
  fieldName: '',
  operator: ComparisonKeys.EQ,
  value: '',
};

export class StructuredRule {
  share: StructuredShare;
  id: string = randomUUID();
  actions: StructuredRuleActionDto[] = [];
  expressions: StructuredRuleExpression[] = [];

  constructor(share: StructuredShare, dto?: StructuredRuleDto) {
    this.share = share;
    if (dto) this.setValuesFromDto(dto);
    makeAutoObservable(this);
  }

  private setValuesFromDto(dto: StructuredRuleDto) {
    this.expressions = dto.expression?.expressions || [];
    this.actions = dto.actions;
  }

  get dto() {
    return {
      expression: this.expressions.length
        ? {
            logicalOperator: 'AND',
            expressions: this.expressions,
          }
        : null,
      actions: this.actions,
    };
  }

  addAction(action: StructuredRuleActionDto = DEFAULT_STRUCTURED_ACTION_DTO) {
    this.actions = [...this.actions, action];
    this.share.debouncedExecutePreview();
  }

  removeAction(actionIndex: number) {
    this.actions = this.actions.filter((_, i) => i !== actionIndex);
    this.share.debouncedExecutePreview();
  }

  editAction(actionIndex: number, action: StructuredRuleActionDto) {
    this.actions = this.actions.map((a, i) => (i === actionIndex ? action : a));
    this.share.debouncedExecutePreview();
  }

  addExpression(
    expression: StructuredRuleExpression = DEFAULT_STRUCTURED_EXPRESSION,
  ) {
    this.expressions = [...this.expressions, expression];
    this.share.debouncedExecutePreview();
  }

  removeExpression(expressionIndex: number) {
    this.expressions = this.expressions.filter((_, i) => i !== expressionIndex);
    this.share.debouncedExecutePreview();
  }

  editExpression(
    expressionIndex: number,
    expression: StructuredRuleExpression,
  ) {
    this.expressions = this.expressions.map((exp, i) =>
      i === expressionIndex ? expression : exp,
    );
    this.share.debouncedExecutePreview();
  }

  delete() {
    this.share.deleteRule(this.id);
    this.share.debouncedExecutePreview();
  }
}
