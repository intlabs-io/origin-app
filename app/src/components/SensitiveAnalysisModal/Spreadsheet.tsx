import { useState } from 'react';
import { toast } from 'react-toastify';

import { AnalysisTypeEnum } from '@/lib/sensitiveAnalysis/types';
import { StructuredRuleActionType } from '@/types/rules/structured';
import {
  XlsxRedactOperations,
  XlsxRule,
  XlsxRuleActionDto,
  XlsxRuleDto,
} from '@/types/rules/xlsx';
import { XlsxShare } from '@/types/shares/xlsx';

import { Body } from './Body';
import Modal from './Modal';
import { GeneratedRule } from './types';

// Using this action string is the best way to compare the actions without having the actions ID's or something similar mess it up
const actionToString = (action: XlsxRuleActionDto) =>
  `${action.actionType}-${action.operation}-${action.value}`;

export const createUniqueXlsxRulesArr = (
  rules: XlsxRule[],
  rulesToAdd: XlsxRule[],
): [XlsxRule[], number, number] => {
  // Seed with existing actions
  const seenActions = new Set<string>(
    rules.flatMap((r) => r.actions.map(actionToString)),
  );

  let addedActionCount = 0;

  // Filter and keep only rules that still have actions after de-dupe
  const uniqueRulesToAdd = rulesToAdd
    .map((rule) => {
      const filteredActions = rule.actions.filter((action) => {
        const key = actionToString(action);
        if (seenActions.has(key)) return false;
        seenActions.add(key);
        addedActionCount += 1;
        return true;
      });
      rule.actions = filteredActions;
      return rule;
    })
    .filter((rule) => rule.actions.length > 0);

  return [
    [...rules, ...uniqueRulesToAdd],
    uniqueRulesToAdd.length,
    addedActionCount,
  ];
};

export const isValidXLSXGeneratedRule = (
  rule: GeneratedRule,
): rule is GeneratedRule & { sheetName: string; ranges: string[] } => {
  return !!(
    rule.sheetName &&
    Array.isArray(rule.ranges) &&
    !!rule.ranges?.length
  );
};

type SheetGroup = {
  sheetName: string;
  ranges: string[];
};

const groupBySheetName = (
  selectedRulesToAdd: GeneratedRule[],
): SheetGroup[] => {
  return selectedRulesToAdd
    .filter(isValidXLSXGeneratedRule)
    .reduce((acc: SheetGroup[], rule) => {
      const existingSheet = acc.find(
        (sheet) => sheet.sheetName === rule.sheetName,
      );

      if (existingSheet) {
        existingSheet.ranges.push(...(rule.ranges || []));
      } else {
        acc.push({
          sheetName: rule.sheetName || '',
          ranges: rule.ranges || [],
        });
      }

      return acc;
    }, []);
};

export default function Spreadsheet({ share }: { share: XlsxShare }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { rules, setRules, dataForSensitiveAnalysis } = share;

  const addRules = (
    generatedRules: GeneratedRule[] | undefined,
    selectedIndexes: number[],
  ) => {
    if (!generatedRules) return toast.error('No rules added');
    const selectedRulesToAdd = generatedRules?.filter((_, index: number) =>
      selectedIndexes.includes(index),
    );

    // Takes current rules and pushes the new rules to state
    if (selectedRulesToAdd?.length === 0) return toast.error('No rules added');
    const sheetGroups = groupBySheetName(selectedRulesToAdd);
    const newSheetRules = sheetGroups.map(
      ({ sheetName, ranges }: { sheetName: string; ranges: string[] }) => {
        const actions = ranges?.map((range: string) => ({
          actionType: StructuredRuleActionType.REDACT,
          operation: XlsxRedactOperations.RANGE,
          value: range,
        }));
        const ruleDto: XlsxRuleDto = {
          actions: actions,
          pageCondition: {
            sheetName,
          },
        };
        return new XlsxRule(share, ruleDto);
      },
    );

    const [mergedRules, newRulesCount, newActionCount] =
      createUniqueXlsxRulesArr([...rules], [...newSheetRules]);

    setRules(mergedRules);

    if (newRulesCount === 0) toast.warning('Found no new actions to add');
    else
      toast.success(
        `${newRulesCount} Rule(s) added & ${newActionCount} Action(s) added`,
      );

    setIsModalOpen(false);
  };

  return (
    <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
      <Body
        analysisType={AnalysisTypeEnum.SPREADSHEET}
        sensitiveAnalysisDataString={dataForSensitiveAnalysis}
        addRules={addRules}
        setIsModalOpen={setIsModalOpen}
      />
    </Modal>
  );
}
