'use client';

import { observer } from 'mobx-react-lite';

import { OriginButton } from '@/components/atoms/OriginButton';
import { DocShare } from '@/types/shares/doc';

import DocRuleCard from './DocRuleCard';

export default observer(function DocRules({ share }: { share: DocShare }) {
  const { rules, addRule } = share;

  return (
    <div className="flex flex-col">
      {rules.map((rule, index) => (
        <DocRuleCard key={rule.id} rule={rule} index={index} />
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
