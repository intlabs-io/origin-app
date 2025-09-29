import { useState } from 'react';
import { toast } from 'react-toastify';

import { AnalysisTypeEnum } from '@/lib/sensitiveAnalysis/types';
import {
  DocRule,
  DocRuleActionTarget,
  DocRuleActionType,
} from '@/types/rules/doc';
import { DocShare } from '@/types/shares/doc';

import { Body } from './Body';
import Modal from './Modal';
import { GeneratedRule, UnstructuredConfig } from './types';

/**
 * Creates an array of unique structured rules and returns it along with the count of unique actions.
 *
 * @param {Rule[]} rules - An array of Rule objects.
 * @param {Rule[]} rulesToAdd - An array of new Rule objects to add.
 * @returns {[Rule[], number]} [uniqueRules, numOfUniqueRules]
 * uniqueRules: An array of unique Rule objects.
 * numOfUniqueRules: The number of unique rules in the uniqueRules array.
 */
const createUniquePdfRulesArr = (
  rules: DocRule[],
  rulesToAdd: DocRule[],
): [DocRule[], number] => {
  const seenRules = new Set<string>();
  const uniqueRulesToAdd: DocRule[] = [];

  // Using this action string is the best way to compare the actions without having the actions ID's or something similar mess it up
  const ruleToString = (rule: DocRule) =>
    `${rule.action}-${rule.target}-${rule.text}`;

  // Add all actions from the existing rules to the seenActions set
  for (const rule of rules) {
    seenRules.add(ruleToString(rule));
  }

  // Check the new gen rules for actions that are not in the seenActions set
  for (const rule of rulesToAdd) {
    // Filtering out duplicate rules
    if (seenRules.has(ruleToString(rule))) continue;
    uniqueRulesToAdd.push(rule);
    seenRules.add(ruleToString(rule));
  }

  return [[...rules, ...uniqueRulesToAdd], uniqueRulesToAdd.length];
};

export default function Unstructured({ share }: { share: DocShare }) {
  const [unstructuredConfig, setUnstructuredConfig] =
    useState<UnstructuredConfig>({
      autoEntity: false,
      autoParagraph: false,
      autoExclude: false,
    });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { rules, dataForSensitiveAnalysis } = share;

  const addRules = (
    generatedRules: GeneratedRule[] | undefined = [],
    selectedIndexes: number[],
  ) => {
    const selectedRulesToAdd = generatedRules.filter(
      (_: GeneratedRule, index: number) => selectedIndexes.includes(index),
    );

    if (selectedRulesToAdd?.length === 0) return toast.error('No rules added');
    const rulesToAdd: DocRule[] = selectedRulesToAdd.map(
      (generatedRule) =>
        new DocRule(share, {
          action: unstructuredConfig.autoExclude
            ? DocRuleActionType.EXCLUDE
            : DocRuleActionType.REDACT,
          target: unstructuredConfig.autoParagraph
            ? DocRuleActionTarget.PARAGRAPHS
            : DocRuleActionTarget.WORDS,
          text: generatedRule.text || '',
          pages: null,
        }),
    );

    const [uniqueRules, numOfUniqueRulesToAdd] = createUniquePdfRulesArr(
      [...rules],
      [...rulesToAdd],
    );

    share.setRules(uniqueRules);

    if (numOfUniqueRulesToAdd === 0)
      toast.warning('Found no new actions to add');
    else toast.success(`${numOfUniqueRulesToAdd} Rule(s) added`);

    setIsModalOpen(false);
  };

  return (
    <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
      <Body
        analysisType={AnalysisTypeEnum.UNSTRUCTURED}
        sensitiveAnalysisDataString={dataForSensitiveAnalysis}
        addRules={addRules}
        setIsModalOpen={setIsModalOpen}
        unstructuredConfig={unstructuredConfig}
        setUnstructuredConfig={setUnstructuredConfig}
      />
    </Modal>
  );
}
