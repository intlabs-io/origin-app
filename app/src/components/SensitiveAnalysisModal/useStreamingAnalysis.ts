import { useCallback, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import { parseSSEStream } from '@/components/SensitiveAnalysisModal/sseParser';
import { PolicyFragment } from '@/lib/graphql/sdk';
import {
  AnalysisTypeEnum,
  CompleteEventData,
  ErrorEventData,
  SensitiveEntity,
  ThinkingEventData,
} from '@/lib/sensitiveAnalysis/types';

import { GeneratedRule } from './types';

// SSE Event wrapper types that include the type field
interface SSEThinkingEvent extends ThinkingEventData {
  type: 'thinking';
}

interface SSECompleteEvent extends CompleteEventData {
  type: 'complete';
}

interface SSEErrorEvent extends ErrorEventData {
  type: 'error';
}

type SSEAnalysisEventData = SSEThinkingEvent | SSECompleteEvent | SSEErrorEvent;
export interface StreamingAnalysisState {
  isLoading: boolean;
  thoughts: string[];
  entities: GeneratedRule[];
  error: string | null;
}

export interface UseStreamingAnalysisReturn extends StreamingAnalysisState {
  startAnalysis: (params: {
    content: string;
    analysisType: AnalysisTypeEnum;
    policies: PolicyFragment[];
  }) => Promise<void>;
  cancelAnalysis: () => void;
  clearState: () => void;
}

/**
 * Convert SensitiveEntity array to GeneratedRule array
 * This bridges the gap between the new analyzeSensitiveContent API and the existing UI components
 */
const convertSensitiveEntitiesToGeneratedRules = (
  entities: SensitiveEntity[],
): GeneratedRule[] => {
  return entities?.map((entity) => ({
    entity: entity.entity,
    rankHex: entity.rankHex,
    reference: entity.reference,
    // Handle different entity types and their specific properties
    path: 'path' in entity ? entity.path : undefined,
    sheetName: 'sheetName' in entity ? entity.sheetName : undefined,
    ranges: 'ranges' in entity ? entity.ranges : undefined,
    text: 'text' in entity ? entity.text : undefined,
  }));
};

export function useStreamingAnalysis(): UseStreamingAnalysisReturn {
  const [state, setState] = useState<StreamingAnalysisState>({
    isLoading: false,
    thoughts: [],
    entities: [],
    error: null,
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  const clearState = useCallback(() => {
    setState({
      isLoading: false,
      thoughts: [],
      entities: [],
      error: null,
    });
  }, []);

  const cancelAnalysis = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setState((prev) => ({
      ...prev,
      isLoading: false,
      error: 'Analysis was cancelled by user',
    }));
    toast.info('Analysis cancelled');
  }, []);

  const startAnalysis = useCallback(
    async (params: {
      content: string;
      analysisType: AnalysisTypeEnum;
      policies: PolicyFragment[];
    }) => {
      // Validation
      if (!params.content?.trim()) {
        toast.error('Please provide content to analyze');
        return;
      }

      if (!params.policies.length) {
        toast.error('Please select at least one policy for analysis');
        return;
      }

      // Clear previous state
      clearState();

      // Set loading state
      setState((prev) => ({ ...prev, isLoading: true }));

      // Create abort controller
      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const response = await fetch('/api/sensitive-analysis/stream', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(params),
          signal: controller.signal,
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to start analysis');
        }

        if (!response.body) {
          throw new Error('No response body received');
        }

        // Use the clean SSE parser - now receives complete JSON objects with type field
        await parseSSEStream<SSEAnalysisEventData>(
          response.body,
          (eventData) => {
            const typedEventData = eventData;

            switch (typedEventData.type) {
              case 'thinking': {
                const thinkingData = typedEventData as SSEThinkingEvent;
                // Handle streaming text and partial entities
                setState((prev) => {
                  const newThoughts = [...prev.thoughts];
                  const thoughtIndex = thinkingData.entities.length - 1;
                  newThoughts[thoughtIndex] =
                    `\n${thinkingData.entities[thoughtIndex]?.thinking || ''}`;

                  return {
                    ...prev,
                    thoughts: newThoughts,
                  };
                });
                break;
              }

              case 'complete': {
                const completeData = typedEventData as SSECompleteEvent;
                const generatedRules = convertSensitiveEntitiesToGeneratedRules(
                  completeData.entities,
                );
                setState((prev) => ({
                  ...prev,
                  isLoading: false,
                  entities: generatedRules,
                }));
                toast.success('Analysis completed successfully!');
                break;
              }

              case 'error': {
                const errorData = typedEventData as SSEErrorEvent;
                setState((prev) => ({
                  ...prev,
                  isLoading: false,
                  error: errorData.message,
                }));
                toast.error(errorData.message);
                break;
              }

              default:
              // Unknown event type - ignore silently for forward compatibility
            }
          },
          (error) => {
            setState((prev) => ({
              ...prev,
              isLoading: false,
              error: error.message,
            }));
            toast.error(error.message);
          },
        );
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          // Analysis was cancelled, state already updated in cancelAnalysis
          return;
        }

        // Error will be handled below and shown to user via toast
        const errorMessage =
          error instanceof Error
            ? error.message
            : 'An error occurred during analysis';

        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: errorMessage,
        }));
        toast.error(errorMessage);
      } finally {
        abortControllerRef.current = null;
      }
    },
    [clearState],
  );

  return {
    ...state,
    startAnalysis,
    cancelAnalysis,
    clearState,
  };
}
