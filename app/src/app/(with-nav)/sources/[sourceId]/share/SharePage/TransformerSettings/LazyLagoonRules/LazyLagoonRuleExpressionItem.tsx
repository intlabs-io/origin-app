import { SmallXButton } from '@/components/atoms/OriginButton';
import { OriginInput } from '@/components/atoms/OriginInput';
import {
  OriginSelect,
  getSelectItemForStringable,
} from '@/components/atoms/OriginSelect';
import { ComparisonKeys } from '@/types';
import {
  StructuredRule,
  StructuredRuleExpression,
} from '@/types/rules/structured';
import { TransformError } from '@/types/shares';

const isComparisonKey = (value: unknown): value is ComparisonKeys => {
  return Object.values(ComparisonKeys).includes(value as ComparisonKeys);
};

export const LazyLagoonRuleExpressionItem = ({
  rule,
  expression,
  fields,
  expressionIndex,
  transformError,
}: {
  rule: StructuredRule;
  expression: StructuredRuleExpression; // must be the expression from the rule
  expressionIndex: number;
  level?: number;
  fields: string[];
  transformError?: TransformError;
}) => {
  return (
    <div className={`align-center flex flex-row my-1`}>
      {fields.length === 0 && (
        <OriginInput
          inputClassName="rounded-r-none"
          className="min-w-[25%] flex-grow"
          name="fieldName"
          placeholder="your data columns..."
          error={
            transformError?.key === 'fieldName'
              ? transformError.message
              : undefined
          }
          value={expression.fieldName}
          onChange={(evt) => {
            const newFieldName = evt.currentTarget.value;
            rule.editExpression(expressionIndex, {
              ...expression,
              fieldName: newFieldName,
            });
          }}
        />
      )}
      {fields.length > 0 && (
        <OriginSelect
          name="fieldName"
          label="Column"
          error={
            transformError?.key === 'fieldName'
              ? transformError.message
              : undefined
          }
          buttonClassName="rounded-r-none"
          setSelectedItem={(item) => {
            const value = item?.value;

            rule.editExpression(expressionIndex, {
              ...expression,
              fieldName: value || '',
            });
          }}
          items={fields.map(getSelectItemForStringable)}
          selectedItem={getSelectItemForStringable(expression.fieldName)}
        />
      )}

      <OriginSelect<string>
        name="comparator"
        label="Comparator"
        error={
          transformError?.key === 'comparator'
            ? transformError.message
            : undefined
        }
        buttonClassName="rounded-none"
        setSelectedItem={(item) => {
          const value = item?.value;
          if (!isComparisonKey(value)) return;

          rule.editExpression(expressionIndex, {
            ...expression,
            operator: value,
          });
        }}
        items={Object.keys(ComparisonKeys).map(getSelectItemForStringable)}
        selectedItem={getSelectItemForStringable<string>(
          expression.operator || ComparisonKeys.EQ,
        )}
      />
      {expression.operator === ComparisonKeys.EXISTS && (
        <OriginSelect<boolean>
          name="value"
          buttonClassName="rounded-l-none"
          className="flex-grow min-w-[25%] self-end"
          error={
            transformError?.key === 'value' ? transformError.message : undefined
          }
          items={[
            getSelectItemForStringable(true),
            getSelectItemForStringable(false),
          ]}
          selectedItem={getSelectItemForStringable(expression.value as boolean)}
          setSelectedItem={(item) => {
            const value = item?.value;
            rule.editExpression(expressionIndex, {
              ...expression,
              value: value as boolean,
            });
          }}
        />
      )}
      {expression.operator !== ComparisonKeys.EXISTS && (
        <OriginInput
          inputClassName="rounded-l-none"
          className="flex-grow min-w-[25%] self-end"
          name="value"
          placeholder="value..."
          error={
            transformError?.key === 'value' ? transformError.message : undefined
          }
          onChange={(evt) => {
            const newValue = evt.currentTarget.value;
            rule.editExpression(expressionIndex, {
              ...expression,
              value: newValue,
            });
          }}
          value={expression.value.toString()}
        />
      )}

      <SmallXButton
        className="ml-1 mb-1 self-end"
        onClick={() => {
          rule.removeExpression(expressionIndex);
        }}
      />
    </div>
  );
};
