'use client';

import { observer } from 'mobx-react-lite';

import { OriginButton } from '@/components/atoms/OriginButton';
import { StructuredShare } from '@/types/shares/structured';

import { LazyLagoonRuleCard } from './LazyLagoonRuleCard';

export const LazyLagoonRules = observer(
  ({ share }: { share: StructuredShare }) => {
    const { rules, fields, addRule, transformError } = share;

    return (
      <div className="flex flex-col">
        {rules.map((rule, index) => (
          <LazyLagoonRuleCard
            key={`rule-${rule.id}-${index}`}
            index={index}
            fields={fields}
            rule={rule}
            // Filtering out the transform error if it's not for the current rule
            transformError={
              transformError?.ruleIndex === index ? transformError : undefined
            }
          />
        ))}
        <OriginButton
          transparent
          className="self-center mt-4"
          onClick={() => addRule()}
        >
          + Add Another Rule
        </OriginButton>
      </div>
    );
  },
);
