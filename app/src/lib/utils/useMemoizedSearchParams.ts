'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

export const useMemoizedSearchParam = (paramName: string) => {
  const searchParams = useSearchParams();
  return useMemo(() => searchParams.get(paramName), [searchParams, paramName]);
};

export const useMemoizedSearchParams = <
  T extends Record<string, string | null> = Record<string, string | null>,
>() => {
  const searchParams = useSearchParams();

  return useMemo(() => {
    const out: Record<string, string | null> = {};
    for (const [key, value] of searchParams.entries()) {
      out[key] = value; // value is string
    }
    return out as T; // caller can narrow T if they know the keys
  }, [searchParams]);
};
