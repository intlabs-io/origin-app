/**
 * Server-Sent Events (SSE) Parser Utility
 * Provides a clean interface for parsing SSE streams into typed JSON objects
 */

export interface SSEEventData<T = object> {
  type: string;
}

export interface SSEParserOptions<T = object> {
  onEvent?: (eventData: T & SSEEventData<T>) => void;
  onError?: (error: Error) => void;
  onComplete?: () => void;
}

/**
 * Parses a ReadableStream of SSE data into clean, typed JSON objects
 * Handles all the string manipulation and parsing internally
 */
export class SSEParser<T = object> {
  private decoder = new TextDecoder();
  private buffer = '';

  constructor(private options: SSEParserOptions<T> = {}) {}

  /**
   * Parse a ReadableStream and emit clean events
   */
  async parseStream(stream: ReadableStream<Uint8Array>): Promise<void> {
    const reader = stream.getReader();

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        // Decode chunk and add to buffer
        const chunk = this.decoder.decode(value, { stream: true });
        this.buffer += chunk;

        // Process complete events in buffer
        this.processBuffer();
      }

      // Process any remaining data in buffer
      this.processBuffer(true);
      this.options.onComplete?.();
    } catch (error) {
      this.options.onError?.(
        error instanceof Error ? error : new Error('SSE parsing failed'),
      );
    } finally {
      reader.releaseLock();
    }
  }

  /**
   * Process buffered data and extract complete SSE events
   */
  private processBuffer(final = false): void {
    const lines = this.buffer.split('\n');

    // Keep the last line in buffer unless this is the final processing
    if (final) {
      this.buffer = '';
    } else {
      this.buffer = lines.pop() || '';
    }

    for (const line of lines) {
      const trimmedLine = line.trim();

      if (trimmedLine === '') {
        continue; // Skip empty lines
      }

      // Parse SSE data field
      if (trimmedLine.startsWith('data:')) {
        const jsonData = trimmedLine.substring(5).trim();
        try {
          const eventData = JSON.parse(jsonData) as T & SSEEventData<T>;
          this.emitEvent(eventData);
        } catch (parseError) {
          const errorMessage =
            parseError instanceof Error
              ? parseError.message
              : 'Unknown parsing error';
          this.options.onError?.(
            new Error(`Failed to parse SSE JSON: ${errorMessage}`),
          );
        }
      }
      // Ignore other SSE fields like id:, retry:, etc. since we only need data
    }
  }

  /**
   * Emit a parsed event to the callback
   */
  private emitEvent(eventData: T & SSEEventData<T>): void {
    try {
      this.options.onEvent?.(eventData);
    } catch (error) {
      this.options.onError?.(
        error instanceof Error ? error : new Error('Event handler failed'),
      );
    }
  }
}

/**
 * Convenience function for parsing SSE streams with promises
 */
export async function parseSSEStream<T = object>(
  stream: ReadableStream<Uint8Array>,
  onEvent: (eventData: T & SSEEventData<T>) => void,
  onError: (error: Error) => void,
): Promise<void> {
  const parser = new SSEParser<T>({
    onEvent,
    onError,
  });

  return parser.parseStream(stream);
}
