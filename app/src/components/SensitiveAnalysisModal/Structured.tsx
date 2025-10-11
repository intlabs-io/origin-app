'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';

import { AnalysisTypeEnum } from '@/lib/sensitiveAnalysis/types';
import { SourceType } from '@/types';
import {
  StructuredRule,
  StructuredRuleActionDto,
  StructuredRuleActionType,
} from '@/types/rules/structured';
import { StructuredShare } from '@/types/shares/structured';

import { Body } from './Body';
import Modal from './Modal';
import { GeneratedRule } from './types';

// Using this action string is the best way to compare the actions without having the actions ID's or something similar mess it up
const actionToString = (action: StructuredRuleActionDto) =>
  `${action.actionType}-${action.fieldName}`;

export const createUniqueStructuredRulesArr = (
  rules: StructuredRule[],
  rulesToAdd: StructuredRule[],
): [StructuredRule[], number, number] => {
  // Populate seenActions set with existing rules' actions
  const seenActions = new Set(
    rules.flatMap((rule) => rule.actions.map(actionToString)),
  );

  // Filter and add unique actions from rulesToAdd
  const uniqueRulesToAdd = rulesToAdd.map((rule) => {
    // Filtering out duplicate rules
    const filteredActions = rule.actions.filter((action) => {
      const actionStr = actionToString(action);
      const isUnique = !seenActions.has(actionStr);
      if (isUnique) seenActions.add(actionStr);
      return isUnique;
    });

    // Modify the existing rule's actions instead of creating new one
    rule.actions = filteredActions;
    return rule;
  });

  return [
    [...rules, ...uniqueRulesToAdd],
    uniqueRulesToAdd.length,
    seenActions.size,
  ];
};

export const isValidStructuredGeneratedRule = (
  rule: GeneratedRule,
): rule is GeneratedRule & { path: string } => {
  return !!rule.path;
};

export default function Structured({ share }: { share: StructuredShare }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { rules, setRules, dataForSensitiveAnalysis, sourceType } = share;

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
    const actions: StructuredRuleActionDto[] = selectedRulesToAdd
      .filter(isValidStructuredGeneratedRule)
      .map(({ path }: { path: string }) => ({
        actionType: StructuredRuleActionType.REDACT,
        fieldName: path,
      }));

    const [mergedRules, newRuleCount, newActionCount] =
      createUniqueStructuredRulesArr(
        [...rules],
        // Adding one rule with all the actions that have been generated
        [
          new StructuredRule(share, {
            actions,
            expression: { logicalOperator: 'AND', expressions: [] },
          }),
        ],
      );

    setRules(mergedRules);

    if (newRuleCount === 0) toast.warning('Found no new actions to add');
    else
      toast.success(
        `${newRuleCount} Rule(s) added & ${newActionCount} Action(s) added`,
      );

    setIsModalOpen(false);
  };

  return (
    <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
      <Body
        analysisType={
          sourceType === SourceType.JSON
            ? AnalysisTypeEnum.JSON
            : AnalysisTypeEnum.CSV
        }
        sensitiveAnalysisDataString={dataForSensitiveAnalysis}
        addRules={addRules}
        setIsModalOpen={setIsModalOpen}
      />
    </Modal>
  );
}
