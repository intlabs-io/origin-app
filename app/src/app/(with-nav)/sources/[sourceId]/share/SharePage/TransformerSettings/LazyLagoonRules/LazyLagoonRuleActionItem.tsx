/* eslint-disable sonarjs/no-duplicate-string */
import { SmallXButton } from '@/components/atoms/OriginButton';
import { OriginInput } from '@/components/atoms/OriginInput';
import {
  OriginSelect,
  getSelectItemForStringable,
} from '@/components/atoms/OriginSelect';
import {
  StructuredRule,
  StructuredRuleActionDto,
  StructuredRuleActionType,
} from '@/types/rules/structured';
import { TransformError } from '@/types/shares';

export const isLazyLagoonActionType = (
  value: unknown,
): value is StructuredRuleActionType => {
  return Object.values(StructuredRuleActionType).includes(
    value as StructuredRuleActionType,
  );
};

export const LazyLagoonRuleActionItem = ({
  rule,
  actionIndex,
  action,
  fields,
  transformError,
}: {
  rule: StructuredRule;
  action: StructuredRuleActionDto;
  actionIndex: number;
  fields: string[];
  transformError?: TransformError;
}) => {
  return (
    <div className="flex flex-row my-1">
      <OriginSelect
        name="actionType"
        label="Action"
        error={
          transformError?.key === 'actionType'
            ? transformError.message
            : undefined
        }
        buttonClassName="rounded-r-none min-w-[112px]"
        setSelectedItem={(item) => {
          const value = item?.value;
          if (!isLazyLagoonActionType(value)) return;
          rule.editAction(actionIndex, { ...action, actionType: value });
        }}
        items={Object.values(StructuredRuleActionType).map(
          getSelectItemForStringable,
        )}
        selectedItem={getSelectItemForStringable(action.actionType)}
      />
      {fields.length > 0 && (
        <OriginSelect
          name="fieldName"
          label="Column"
          error={
            transformError?.key === 'fieldName'
              ? transformError.message
              : undefined
          }
          buttonClassName="rounded-l-none min-w-[128px]"
          setSelectedItem={(item) => {
            const value = item?.value;
            rule.editAction(actionIndex, { ...action, fieldName: value });
          }}
          items={fields.map(getSelectItemForStringable)}
          selectedItem={
            action.fieldName
              ? getSelectItemForStringable(action.fieldName)
              : undefined
          }
        />
      )}
      {fields.length == 0 && (
        <OriginInput
          className="flex-grow"
          inputClassName="rounded-l-none"
          name="fieldName"
          error={
            transformError?.key === 'fieldName'
              ? transformError.message
              : undefined
          }
          placeholder="which column?..."
          onChange={(evt) => {
            rule.editAction(actionIndex, {
              ...action,
              fieldName: evt.target.value,
            });
          }}
          value={action.fieldName || ''}
        />
      )}
      <SmallXButton
        className="ml-1 mb-1 self-end"
        onClick={() => rule.removeAction(actionIndex)}
      />
    </div>
  );
};
