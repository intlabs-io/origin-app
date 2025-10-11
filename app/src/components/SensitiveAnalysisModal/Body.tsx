'use client';

import { XIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';

import { OriginButton } from '@/components/atoms/OriginButton';
import { PolicyFragment } from '@/lib/graphql/sdk';
import { AnalysisTypeEnum } from '@/lib/sensitiveAnalysis/types';

import GenerateRulesReport from './GenerateRulesReport';
import { PolicySelect } from './PolicySelect';
import StreamingThoughts from './StreamingThoughts';
import { GeneratedRule, UnstructuredConfig } from './types';
import { useStreamingAnalysis } from './useStreamingAnalysis';

export function Body({
  addRules,
  analysisType,
  sensitiveAnalysisDataString,
  setIsModalOpen,
  unstructuredConfig,
  setUnstructuredConfig,
}: {
  addRules: (
    generatedRules: GeneratedRule[] | undefined,
    selectedIndexes: number[],
  ) => void;
  analysisType: AnalysisTypeEnum;
  sensitiveAnalysisDataString: string | undefined;
  setIsModalOpen: (isOpen: boolean) => void;
  unstructuredConfig?: UnstructuredConfig;
  setUnstructuredConfig?: (config: UnstructuredConfig) => void;
}) {
  // state for the generate rules
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  // State for the sensitive analysis
  const [policiesSelected, setPoliciesSelected] = useState<PolicyFragment[]>(
    [],
  );

  const [analysisDidRun, setAnalysisDidRun] = useState(false);

  // Always use streaming analysis
  const streaming = useStreamingAnalysis();

  const generateRules = async () => {
    // Validation before starting
    if (!sensitiveAnalysisDataString?.trim()) {
      toast.error('Please provide content to analyze');
      return;
    }

    if (!policiesSelected.length) {
      toast.error('Please select at least one policy for analysis');
      return;
    }

    // Always use streaming analysis
    streaming.clearState();
    try {
      await streaming.startAnalysis({
        content: sensitiveAnalysisDataString,
        analysisType: analysisType,
        policies: policiesSelected,
      });
      setAnalysisDidRun(true);
    } catch (error) {
      console.error('Failed to start analysis:', error);
      toast.error('Failed to start analysis. Please try again.');
      setAnalysisDidRun(false);
    }
  };

  const toggleSelectAll = () => {
    const currentRules = streaming.entities;
    if (selectedIndexes.length === currentRules?.length) {
      setSelectedIndexes([]);
    } else {
      setSelectedIndexes(
        Array.from({ length: currentRules?.length ?? 0 }, (_, i) => i),
      );
    }
  };

  // Cancel the request and handle the cancel events
  const handleCancel = () => {
    streaming.cancelAnalysis();
  };

  const handleRemovePolicy = (policyToRemove: PolicyFragment) => {
    setPoliciesSelected(
      policiesSelected.filter((policy) => policy.id !== policyToRemove.id),
    );
  };

  // Current state from streaming
  const currentIsLoading = streaming.isLoading;
  const currentRules = streaming.entities;
  const hasError = streaming.error;

  return (
    <>
      <div className="flex-grow overflow-y-auto">
        <div className="my-6">
          <div className="flex gap-x-4">
            <PolicySelect
              value={policiesSelected}
              setValue={setPoliciesSelected}
              secondary
              placeholder="Choose Policy(s)"
            />
            <div className="flex gap-x-2 items-center">
              <OriginButton
                buttonStyle="dark-primary"
                disabled={
                  currentIsLoading || (currentRules && currentRules.length > 0)
                }
                onClick={generateRules}
              >
                Analyze Content
              </OriginButton>
              {currentIsLoading && (
                <OriginButton
                  transparent
                  onClick={handleCancel}
                  aria-label="Cancel analysis"
                >
                  Cancel
                </OriginButton>
              )}
            </div>
          </div>
          {/* Selected policies tags */}
          {policiesSelected.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {policiesSelected.map((policy) => (
                <span
                  key={policy.id}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                >
                  {policy.name}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleRemovePolicy(policy);
                    }}
                    className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-primary/20 focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <XIcon className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Error display */}
        {hasError && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <div className="text-sm text-red-700 dark:text-red-300">
              {hasError}
            </div>
          </div>
        )}

        {/* Streaming LLM text - always shown */}
        {currentRules?.length === 0 && (
          <StreamingThoughts
            thoughts={streaming.thoughts}
            isLoading={streaming.isLoading}
          />
        )}

        {/* Results display */}
        {!currentIsLoading && currentRules && currentRules.length > 0 && (
          <GenerateRulesReport
            generatedRules={currentRules}
            selectedIndexes={selectedIndexes}
            setSelectedIndexes={setSelectedIndexes}
            unstructuredConfig={unstructuredConfig}
            setUnstructuredConfig={setUnstructuredConfig}
          />
        )}
        {analysisDidRun && !currentIsLoading && currentRules?.length === 0 && (
          <p>No sensitive items found in this document.</p>
        )}
      </div>
      <footer className="p-2 text-white">
        <div className="flex justify-between">
          <OriginButton
            buttonStyle="danger"
            onClick={() => setIsModalOpen(false)}
          >
            Cancel
          </OriginButton>
          <OriginButton transparent onClick={toggleSelectAll}>
            {selectedIndexes.length === currentRules?.length
              ? 'Deselect All'
              : 'Select All'}
          </OriginButton>
          <OriginButton
            disabled={!selectedIndexes.length}
            onClick={() => addRules(currentRules, selectedIndexes)}
          >
            Add Rules
          </OriginButton>
        </div>
      </footer>
    </>
  );
}
