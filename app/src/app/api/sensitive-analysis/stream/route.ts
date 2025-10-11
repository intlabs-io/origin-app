import { NextRequest } from 'next/server';

import { PolicyFragment } from '@/lib/graphql/sdk';
import { analyzeSensitiveContent } from '@/lib/sensitiveAnalysis/analyze';
import {
  AnalysisEventData,
  AnalysisTypeEnum,
} from '@/lib/sensitiveAnalysis/types';

export const runtime = 'nodejs';

interface StreamingRequestBody {
  content: string;
  analysisType: AnalysisTypeEnum;
  policies: PolicyFragment[];
}

/**
 * Streaming API endpoint for sensitive analysis
 * Returns Server-Sent Events (SSE) to show LLM thought process in real-time
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as StreamingRequestBody;

    // Validation
    if (!body.content?.trim()) {
      return new Response(
        JSON.stringify({ error: 'Content is required for analysis' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        },
      );
    }

    if (
      !Array.isArray(body.policies) ||
      body.policies.length === 0 ||
      !body.policies.every(
        (p) =>
          p &&
          typeof p.id === 'string' &&
          p.id &&
          typeof p.name === 'string' &&
          p.name,
      )
    ) {
      return new Response(
        JSON.stringify({ error: 'At least one valid policy must be selected' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        },
      );
    }

    const validTypes = new Set<AnalysisTypeEnum>([
      AnalysisTypeEnum.UNSTRUCTURED,
      AnalysisTypeEnum.CSV,
      AnalysisTypeEnum.JSON,
      AnalysisTypeEnum.SPREADSHEET,
    ]);
    if (!body.analysisType || !validTypes.has(body.analysisType)) {
      return new Response(
        JSON.stringify({ error: 'Valid analysis type is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    // Create a ReadableStream for Server-Sent Events
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        const abort = () => {
          try {
            controller.close();
          } catch {}
        };
        // Best-effort: stop streaming if client disconnects
        const requestWithSignal = request as NextRequest & {
          signal?: AbortSignal;
        };
        requestWithSignal?.signal?.addEventListener?.('abort', abort);

        // Helper function to send SSE data with type included in data
        const sendEvent = (
          type: 'thinking' | 'complete' | 'error',
          data: AnalysisEventData,
        ) => {
          const eventData = { type, ...data };
          const sseData = `data: ${JSON.stringify(eventData)}\n\n`;
          controller.enqueue(encoder.encode(sseData));
        };

        try {
          // Start the streaming analysis with direct event callback
          await analyzeSensitiveContent(
            {
              content: body.content,
              analysisType: body.analysisType,
              policies: body.policies,
            },
            (
              type: 'thinking' | 'complete' | 'error',
              data: AnalysisEventData,
            ) => {
              // Send event directly to SSE stream
              sendEvent(type, data);

              // Close stream on completion or error
              if (type === 'complete' || type === 'error') {
                controller.close();
              }
            },
          );
        } catch (error) {
          // eslint-disable-next-line no-console
          console.error('Streaming analysis error:', error);
          sendEvent('error', {
            message:
              error instanceof Error
                ? error.message
                : 'An error occurred during analysis',
          });
          controller.close();
        }
      },
    });

    // Return the streaming response
    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('API route error:', error);
    return new Response(
      JSON.stringify({
        error:
          error instanceof Error
            ? error.message
            : 'An error occurred during analysis',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  }
}
