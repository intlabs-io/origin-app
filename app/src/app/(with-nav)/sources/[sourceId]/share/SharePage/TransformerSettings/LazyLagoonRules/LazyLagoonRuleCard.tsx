import { observer } from 'mobx-react-lite';

import { StructuredRule } from '@/types/rules/structured';
import { TransformError } from '@/types/shares';

import { RuleCard } from '../RuleCard';
import { LazyLagoonRuleActionItem } from './LazyLagoonRuleActionItem';
import { LazyLagoonRuleExpressionItem } from './LazyLagoonRuleExpressionItem';

export const LazyLagoonRuleCard = observer(
  ({
    index,
    rule,
    fields,
    transformError,
  }: {
    index: number;
    rule: StructuredRule;
    fields: string[];
    transformError?: TransformError;
  }) => {
    return (
      <RuleCard ruleIndex={index} didPressDelete={() => rule.delete()}>
        <span className="text-sm text-neutral whitespace-nowrap mb-1">
          Choose the actions that should be applied in this rule:
        </span>
        {rule.actions.map((action, actionIndex) => (
          <LazyLagoonRuleActionItem
            key={`lazy-lagoon-rule-${rule.id}-action-${actionIndex}`}
            rule={rule}
            actionIndex={actionIndex}
            fields={fields}
            action={action}
            transformError={
              transformError?.ruleIndex === index &&
              transformError?.actionIndex === actionIndex
                ? transformError
                : undefined
            }
          />
        ))}
        <div
          className="cursor-pointer text-md text-neutral hover:text-neutral mt-1"
          onClick={() => rule.addAction()}
        >
          + Add Action
        </div>
        <hr className="my-2 brand-neutral-500 rounded"></hr>
        {!!rule.expressions?.length && (
          <span className="text-sm text-neutral whitespace-nowrap mb-1">
            Rule applies if all the following conditions are met:
          </span>
        )}
        {rule.expressions.map((expression, expressionIndex) => {
          return (
            <LazyLagoonRuleExpressionItem
              expressionIndex={expressionIndex}
              key={`lazy-lagoon-rule-${rule.id}-expression-${expressionIndex}`}
              rule={rule}
              expression={expression}
              fields={fields}
              transformError={
                transformError?.ruleIndex === index &&
                transformError?.expressionIndex === expressionIndex
                  ? transformError
                  : undefined
              }
            />
          );
        })}
        <div
          className="cursor-pointer text-md text-neutral hover:text-neutral"
          onClick={() => rule.addExpression()}
        >
          + Add Condition
        </div>
      </RuleCard>
    );
  },
);
