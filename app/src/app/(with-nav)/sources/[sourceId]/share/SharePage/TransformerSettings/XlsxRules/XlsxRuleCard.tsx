import { Popover } from '@headlessui/react';
import { TriangleAlertIcon } from 'lucide-react';
import { observer } from 'mobx-react-lite';

import { OriginCheckbox } from '@/components/atoms/OriginCheckbox';
import {
  OriginSelect,
  getSelectItemForStringable,
} from '@/components/atoms/OriginSelect';
import { XlsxRule } from '@/types/rules/xlsx';
import { TransformError } from '@/types/shares';
import { XlsxSheetMinimal } from '@/types/shares/xlsx';

import { RuleCard } from '../RuleCard';
import { XlsxRuleActionItem } from './XlsxRuleActionItem';

export const XlsxRuleCard = observer(
  ({
    index: ruleIndex,
    rule,
    sheetMinimals,
    bgColors,
    textColors,
    transformError,
  }: {
    index: number;
    rule: XlsxRule;
    sheetMinimals: XlsxSheetMinimal[] | undefined;
    bgColors: string[];
    textColors: string[];
    transformError: TransformError | undefined;
  }) => {
    return (
      <RuleCard ruleIndex={ruleIndex} didPressDelete={() => rule.delete()}>
        <span className="text-sm text-neutral whitespace-nowrap mb-1">
          Choose the actions that should be applied in this rule:
        </span>
        {rule.actions?.map((action, actionIndex) => (
          <XlsxRuleActionItem
            bgColors={bgColors}
            textColors={textColors}
            key={`rule-action-item-${actionIndex}`}
            rule={rule}
            actionIndex={actionIndex}
            action={action}
            transformError={
              transformError?.actionIndex === actionIndex
                ? transformError
                : undefined
            }
          />
        ))}
        <span
          className="cursor-pointer text-md text-neutral hover:text-neutral-shade"
          onClick={() => rule.addAction()}
        >
          + Add Action
        </span>
        <hr className="text-neutral rounded"></hr>
        {sheetMinimals && (
          <div className="flex items-center space-x-2">
            <span className="flex-grow text-sm text-neutral whitespace-nowrap">
              Choose which sheet to apply this rule to:
            </span>

            <OriginSelect
              items={sheetMinimals?.map((sheet) =>
                getSelectItemForStringable(sheet.sheetName),
              )}
              selectedItem={
                rule.sheetName
                  ? getSelectItemForStringable(rule.sheetName)
                  : undefined
              }
              setSelectedItem={(item) => rule.setSheetName(item?.value)}
            />
          </div>
        )}
        <span className="text-sm text-neutral whitespace-nowrap">
          Choose how this rule should be applied:
        </span>
        <div className="space-y-2 mt-2">
          <div className="flex items-center">
            <OriginCheckbox
              error={
                transformError?.key === 'includeFormulas'
                  ? transformError
                  : undefined
              }
              label="Keep Formulas"
              checked={rule.includeFormulas}
              onChange={(b) => rule.setIncludeFormulas(b)}
            />

            {rule.includeFormulas && (
              <Popover className="relative">
                <Popover.Button>
                  <TriangleAlertIcon
                    className="text-orange-400"
                    width={20}
                    height={20}
                  />
                </Popover.Button>

                <Popover.Panel className="absolute z-50 bg-background rounded-md shadow-md p-4 flex flex-col">
                  <span className="whitespace-nowrap">Warning this may</span>
                  <span className="whitespace-nowrap">break computed</span>
                  <span className="whitespace-nowrap">values outside the</span>
                  <span className="whitespace-nowrap">redacted ranges</span>
                </Popover.Panel>
              </Popover>
            )}
          </div>
          <OriginCheckbox
            error={
              transformError?.key === 'nonEmptyValueRedact'
                ? transformError
                : undefined
            }
            label="Show **redacted** for redacted values"
            checked={rule.nonEmptyValueRedact}
            onChange={(b) => rule.setNonEmptyValueRedact(b)}
          />
        </div>
      </RuleCard>
    );
  },
);
