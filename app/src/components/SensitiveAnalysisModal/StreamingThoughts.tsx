'use client';

import { useEffect, useRef } from 'react';

interface StreamingThoughtsProps {
  thoughts: string[];
  isLoading: boolean;
}

export default function StreamingThoughts({
  thoughts,
  isLoading,
}: StreamingThoughtsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new thoughts arrive
  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [thoughts]);

  if (!isLoading && thoughts.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="max-h-32 overflow-y-auto py-2 space-y-2"
      aria-live="polite"
      aria-atomic="false"
    >
      <div className="text-neutral-700 whitespace-pre-wrap leading-relaxed">
        {thoughts.map((thought) => thought).join('')}
      </div>

      {isLoading && (
        <div className="flex items-center space-x-2 text-sm text-neutral-500">
          <div className="flex space-x-1">
            <div className="w-1 h-1 bg-neutral-600 rounded-full animate-pulse"></div>
            <div
              className="w-1 h-1 bg-neutral-600 rounded-full animate-pulse"
              style={{ animationDelay: '0.2s' }}
            ></div>
            <div
              className="w-1 h-1 bg-neutral-600 rounded-full animate-pulse"
              style={{ animationDelay: '0.4s' }}
            ></div>
          </div>
          <span>Analyzing...</span>
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
}
