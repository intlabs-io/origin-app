// AI generated typeguards for our rules
// If the Rule DTOs change, we need to update these typeguards
import { isPlainObject } from '@/lib/graphql/sdk';

import { ComparisonKeys, TimeConstants, TimeOperators } from '..';
import { DocRuleActionTarget, DocRuleActionType, DocRuleDto } from './doc';
import {
  StructuredRuleActionDto,
  StructuredRuleActionType,
  StructuredRuleDto,
  StructuredRuleExpression,
} from './structured';
import { XlsxRedactOperations, XlsxRuleDto } from './xlsx';

export const XlsxExcludeOperations = {
  COLUMN: 'COLUMN',
  ROW: 'ROW',
};

/*
 * XLSX
 */

export function isXlsxRuleDto(obj: unknown): obj is XlsxRuleDto {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    // Validate `actions`
    'actions' in obj &&
    Array.isArray(obj.actions) &&
    obj.actions.every(
      (action) =>
        typeof action === 'object' &&
        action !== null &&
        'actionType' in action &&
        Object.values(StructuredRuleActionType).includes(action.actionType) &&
        ('fieldName' in action
          ? action.fieldName === null || typeof action.fieldName === 'string'
          : true) &&
        ('operation' in action
          ? action.operation === null ||
            typeof action.operation === 'string' ||
            Object.values(XlsxRedactOperations).includes(
              action.operation as keyof typeof XlsxRedactOperations,
            ) ||
            Object.values(XlsxExcludeOperations).includes(
              action.operation as keyof typeof XlsxExcludeOperations,
            )
          : true) &&
        ('value' in action
          ? action.value === null || typeof action.value === 'string'
          : true),
    ) &&
    // Validate `pageCondition`
    'pageCondition' in obj &&
    typeof obj.pageCondition === 'object' &&
    obj.pageCondition !== null &&
    (() => {
      const pageCond = obj.pageCondition as Record<string, unknown>; // Explicit assertion
      return (
        ('sheetName' in pageCond
          ? typeof pageCond.sheetName === 'string'
          : true) &&
        ('includeFormulas' in pageCond
          ? typeof pageCond.includeFormulas === 'boolean'
          : true) &&
        ('nonEmptyValueRedact' in pageCond
          ? typeof pageCond.nonEmptyValueRedact === 'boolean'
          : true)
      );
    })()
  );
}

/*
 * Structured
 */
// small helpers
const isEnumValue = <T extends Record<string, string>>(
  e: T,
  v: unknown,
): v is T[keyof T] => typeof v === 'string' && Object.values(e).includes(v);

// ---- leaf guards
export function isStructuredRuleActionDto(
  obj: unknown,
): obj is StructuredRuleActionDto {
  if (!isPlainObject(obj)) return false;
  const { actionType, fieldName } = obj;

  const actionTypeOk = isEnumValue(StructuredRuleActionType, actionType);
  const fieldNameOk =
    fieldName === undefined ||
    fieldName === null ||
    typeof fieldName === 'string';

  return actionTypeOk && fieldNameOk;
}

export function isStructuredRuleExpression(
  obj: unknown,
): obj is StructuredRuleExpression {
  if (!isPlainObject(obj)) return false;
  const { operator, fieldName, value } = obj;

  const operatorOk =
    isEnumValue(ComparisonKeys, operator) ||
    isEnumValue(TimeOperators, operator);

  const fieldNameOk = typeof fieldName === 'string';

  const valueOk =
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    value instanceof Date ||
    isEnumValue(TimeConstants, value);

  return operatorOk && fieldNameOk && valueOk;
}

// ---- main guard
export function isStructuredRuleDto(obj: unknown): obj is StructuredRuleDto {
  if (!isPlainObject(obj)) return false;

  // actions: StructuredRuleActionDto[]
  const actions = (obj as { actions: unknown }).actions;
  if (!Array.isArray(actions) || !actions.every(isStructuredRuleActionDto))
    return false;

  // expression: { logicalOperator: 'AND' | 'OR'; expressions: StructuredRuleExpression[] | null } | null
  const expression = (obj as { expression: unknown }).expression;
  if (expression !== null && expression !== undefined) {
    if (!isPlainObject(expression)) return false;

    const { logicalOperator, expressions } = expression as {
      logicalOperator: unknown;
      expressions: unknown;
    };

    const logicalOk = logicalOperator === 'AND' || logicalOperator === 'OR';
    if (!logicalOk) return false;

    const expressionsOk =
      expressions === null ||
      (Array.isArray(expressions) &&
        expressions.every(isStructuredRuleExpression));

    if (!expressionsOk) return false;
  }

  return true;
}
/*
 * Docs
 */

export function isDocRuleDto(value: unknown): value is DocRuleDto {
  function isPlainObject(x: unknown): x is Record<string, unknown> {
    return (
      typeof x === 'object' &&
      x !== null &&
      Object.getPrototypeOf(x) === Object.prototype
    );
  }

  const actionValues = new Set<string>(Object.values(DocRuleActionType));
  const targetValues = new Set<string>(Object.values(DocRuleActionTarget));

  if (!isPlainObject(value)) return false;

  const { id, action, target, text, pages } = value;

  if (id !== undefined && typeof id !== 'string') return false;

  if (typeof action !== 'string' || !actionValues.has(action)) return false;
  if (typeof target !== 'string' || !targetValues.has(target)) return false;

  if (typeof text !== 'string') return false;

  // pages is required, but can be null
  if (!('pages' in value)) return false;
  if (pages !== null) {
    if (!Array.isArray(pages)) return false;
    if (!pages.every((n) => typeof n === 'number' && Number.isFinite(n)))
      return false;
  }

  return true;
}
