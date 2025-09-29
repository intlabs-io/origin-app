import { ChangeEvent, ReactNode } from 'react';

import { SmallXButton } from '@/components/atoms/OriginButton';
import { OriginInput } from '@/components/atoms/OriginInput';
import {
  OriginSelect,
  OriginSelectItem,
  getSelectItemForStringable,
} from '@/components/atoms/OriginSelect';
import { Falsy } from '@/types';
import { StructuredRuleActionType } from '@/types/rules/structured';
import {
  XlsxExcludeOperations,
  XlsxRedactOperations,
  XlsxRule,
  XlsxRuleActionDto,
} from '@/types/rules/xlsx';
import { TransformError } from '@/types/shares';

const isXlsxActionType = (
  value: unknown,
): value is StructuredRuleActionType => {
  return Object.values(StructuredRuleActionType).includes(
    value as StructuredRuleActionType,
  );
};

const getSelectItemForColor = (color: string): OriginSelectItem<string> => {
  return {
    id: color,
    content: (
      <span className="flex items-center font-mono">
        #{color}
        &nbsp;
        <div
          className={'h-2 w-2 p-2 rounded'}
          style={{ background: `#${color}` }}
        />
      </span>
    ),
    value: color,
  };
};

const getInputLabel = (op: string | Falsy) => {
  switch (op) {
    case XlsxRedactOperations.RANGE:
      return 'Cell Range';
    case XlsxRedactOperations.ROW:
      return 'Rows';
    case XlsxRedactOperations.COLUMN:
      return 'Columns';
    case XlsxRedactOperations.TEXT_COLOR:
      return 'Text Color';
    case XlsxRedactOperations.BG_COLOR:
      return 'Background Color';
    default:
      return 'Value';
  }
};

const getPlaceholder = (op: string | Falsy) => {
  switch (op) {
    case XlsxRedactOperations.RANGE:
      return 'A#:Z#';
    case XlsxRedactOperations.VALUE:
      return 'Specify a value...';
    case XlsxRedactOperations.ROW:
      return '1,2,3';
    case XlsxRedactOperations.COLUMN:
      return 'A,B,C';
    case XlsxRedactOperations.TEXT_COLOR:
    case XlsxRedactOperations.BG_COLOR:
      return '#hex';
    default:
      return '';
  }
};

const textInput = (
  action: XlsxRuleActionDto,
  transformError: TransformError | undefined,
  onChange: (value: string) => void,
) => (
  <OriginInput
    inputClassName="rounded-l-none"
    name={action.operation || undefined}
    error={transformError?.key === 'value' ? transformError : undefined}
    label={getInputLabel(action.operation)}
    placeholder={getPlaceholder(action.operation)}
    onChange={(evt: ChangeEvent<HTMLInputElement>) =>
      onChange(evt.target.value)
    }
    value={action.value || ''}
  />
);

const getColorSelectInput = (
  action: XlsxRuleActionDto,
  hexColors: string[],
  transformError: TransformError | undefined,
  onChange: (value: string | null) => void,
) => (
  <OriginSelect
    label={getInputLabel(action.operation)}
    error={transformError?.key === 'value' ? transformError : undefined}
    buttonClassName="rounded-l-none min-w-[128px]"
    className="flex-grow"
    setSelectedItem={(item) => onChange(item?.value || null)}
    items={hexColors.map(getSelectItemForColor)}
    selectedItem={
      action.value ? getSelectItemForColor(action.value) : undefined
    }
  />
);

export const XlsxRuleActionItem = ({
  action,
  actionIndex,
  rule,
  bgColors,
  textColors,
  transformError,
}: {
  action: XlsxRuleActionDto;
  actionIndex: number;
  rule: XlsxRule;
  bgColors: string[];
  textColors: string[];
  transformError: TransformError | undefined;
}) => {
  const handleInputChange = (value: string | null) => {
    rule.editAction(actionIndex, { ...action, value });
  };

  // Determine the appropriate input component based on the operation type
  const getValueInputComponent = (): ReactNode => {
    const { operation } = action;
    // Use color selector for color operations when colors are available
    if (operation === XlsxRedactOperations.TEXT_COLOR && textColors?.length) {
      return getColorSelectInput(
        action,
        textColors,
        transformError,
        handleInputChange,
      );
    }

    if (operation === XlsxRedactOperations.BG_COLOR && bgColors?.length) {
      return getColorSelectInput(
        action,
        bgColors,
        transformError,
        handleInputChange,
      );
    }

    // Default to text input for all other operations
    return textInput(action, transformError, handleInputChange);
  };

  // DEFAULT
  return (
    <div className="flex flex-row items-end mt-2">
      <OriginSelect<StructuredRuleActionType>
        name="actionType"
        error={
          transformError?.key === 'actionType' ? transformError : undefined
        }
        label="Action"
        buttonClassName="rounded-r-none min-w-[112px]"
        setSelectedItem={(item) => {
          const value = item?.value;
          if (!isXlsxActionType(value)) return;
          rule.editAction(actionIndex, { ...action, actionType: value });
        }}
        items={Object.values(StructuredRuleActionType).map(
          getSelectItemForStringable,
        )}
        selectedItem={getSelectItemForStringable(action.actionType)}
      />
      <OriginSelect
        name="operation"
        error={transformError?.key === 'operation' ? transformError : undefined}
        label="Target"
        buttonClassName="rounded-none min-w-[128px]"
        setSelectedItem={(item) => {
          if (!item?.value) return; // shouldn't happen
          rule.editAction(actionIndex, { ...action, operation: item.value });
        }}
        items={(action.actionType === StructuredRuleActionType.REDACT
          ? Object.values(XlsxRedactOperations)
          : Object.values(XlsxExcludeOperations)
        ).map((operation) => getSelectItemForStringable(operation))}
        selectedItem={
          action.operation
            ? getSelectItemForStringable(action.operation)
            : undefined
        }
      />
      {getValueInputComponent()}
      <SmallXButton
        className="ml-1 mb-1"
        onClick={() => rule.removeAction(actionIndex)}
      />
    </div>
  );
};
