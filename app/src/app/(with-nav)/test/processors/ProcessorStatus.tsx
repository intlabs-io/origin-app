'use client';

import useSWR from 'swr';

import { SourceType } from '@/types';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function ProcessorData({ type }: { type: string }) {
  const { data, error, isLoading } = useSWR(
    `/api/processors?type=${type}`,
    fetcher,
  );

  if (error) {
    return (
      <div className="p-4 my-2 border border-red-400 rounded bg-red-50">
        <p className="font-semibold text-red-800">
          Failed to load status for {type}
        </p>
        <pre className="mt-2 text-sm text-red-600">
          {JSON.stringify(error, null, 2)}
        </pre>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="p-4 my-2 border border-gray-200 rounded bg-gray-50 animate-pulse">
        <p className="font-semibold text-gray-600">
          Loading status for {type}...
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 my-2 border border-gray-200 rounded bg-gray-50">
      <p className="font-semibold text-gray-800">Status for {type}:</p>
      <pre className="mt-2 text-sm text-gray-600">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export default function ProcessorStatus() {
  return (
    <div className="mt-6">
      <ProcessorData type={SourceType.XLSX} />
      <ProcessorData type={SourceType.PDF} />
      <ProcessorData type={SourceType.JSON} />
    </div>
  );
}
