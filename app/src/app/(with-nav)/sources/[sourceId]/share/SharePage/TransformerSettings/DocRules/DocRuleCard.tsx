import { observer } from 'mobx-react-lite';

import { SmallXButton } from '@/components/atoms/OriginButton';
import { OriginInput } from '@/components/atoms/OriginInput';
import {
  OriginSelect,
  getSelectItemForStringable,
} from '@/components/atoms/OriginSelect';
import { cn } from '@/lib/utils/cn';
import {
  DocRule,
  DocRuleActionTarget,
  DocRuleActionType,
} from '@/types/rules/doc';

import { RuleCard } from '../RuleCard';

// type guard functions
const isDocRuleActionType = (value: unknown): value is DocRuleActionType => {
  return Object.values(DocRuleActionType).includes(value as DocRuleActionType);
};

const isDocRuleActionTarget = (
  value: unknown,
): value is DocRuleActionTarget => {
  return Object.values(DocRuleActionTarget).includes(
    value as DocRuleActionTarget,
  );
};

export default observer(function DocRuleCard({
  rule,
  index,
}: {
  rule: DocRule;
  index: number;
}) {
  return (
    <RuleCard ruleIndex={index} didPressDelete={() => rule.delete()}>
      <span className="text-sm text-neutral whitespace-nowrap mb-1">
        Choose the action that should be applied in this rule:
      </span>
      <div className="flex">
        <OriginSelect
          name="actionType"
          label="Action"
          buttonClassName="rounded-r-none min-w-[112px]"
          setSelectedItem={(item) => {
            const value = item?.value;
            if (!isDocRuleActionType(value)) return;
            rule.setAction(value);
          }}
          items={Object.values(DocRuleActionType).map(
            getSelectItemForStringable,
          )}
          selectedItem={getSelectItemForStringable(rule.action)}
        />
        <OriginSelect
          name="target"
          label="Target"
          buttonClassName="rounded-none min-w-[128px]"
          setSelectedItem={(item) => {
            const value = item?.value;
            if (!isDocRuleActionTarget(value)) return;
            rule.setTarget(value);
          }}
          items={Object.values(DocRuleActionTarget).map(
            getSelectItemForStringable,
          )}
          selectedItem={getSelectItemForStringable(rule.target)}
        />

        <div className="flex flex-col flex-grow">
          <span className="text-sm text-neutral">Containing</span>
          <OriginInput
            placeholder="containing this text..."
            inputClassName="rounded-l-none"
            value={rule.text}
            onChange={(evt) => {
              rule.setText(evt.target.value);
            }}
          />
        </div>
      </div>
      {rule.pages === null ? (
        <span
          className={cn(
            'text-sm cursor-pointer self-end',
            'text-neutral hover:text-neutral', // text color
          )}
          onClick={() => {
            rule.setPages('');
          }}
        >
          Specify pages?
        </span>
      ) : (
        <div className="flex gap-2 mt-2">
          <div className="flex flex-grow flex-col">
            <span className="text-sm text-neutral">Pages</span>
            <OriginInput
              className="flex-grow rounded"
              name="text"
              placeholder="e.g. 1-3, 6"
              value={rule.pages || ''}
              onChange={(evt) => {
                rule.setPages(evt.target.value);
              }}
            />
          </div>

          <SmallXButton
            className="self-end"
            onClick={() => rule.setPages(null)}
          />
        </div>
      )}
    </RuleCard>
  );
});
