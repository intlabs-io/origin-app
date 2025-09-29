import { observer } from 'mobx-react-lite';

import { OriginButton } from '@/components/atoms/OriginButton';
import { XlsxShare } from '@/types/shares/xlsx';

import { XlsxRuleCard } from './XlsxRuleCard';

export const XlsxRules = observer(({ share }: { share: XlsxShare }) => {
  const {
    rules,
    addRule,
    bgColors,
    textColors,
    sheetMinimals,
    transformError,
  } = share;

  return (
    <div className="flex flex-col">
      {rules.map((rule, index: number) => (
        <XlsxRuleCard
          key={`rule-${rule.id}-${index}`}
          index={index}
          bgColors={bgColors}
          textColors={textColors}
          sheetMinimals={sheetMinimals}
          transformError={
            transformError?.ruleIndex === index ? transformError : undefined
          }
          rule={rule}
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
});
