import { useEffect } from 'react';
import { toast } from 'react-toastify';
import useSWR from 'swr';
import { BareFetcher, PublicConfiguration } from 'swr/_internal';

import fetcher from '@/lib/utils/fetcher';

export const useSwrWithErrorHandling = <T>(
  path: string | null | undefined,
  config?: Partial<PublicConfiguration<T, unknown, BareFetcher<T>>> | undefined,
) => {
  const { error, ...rest } = useSWR<T>(path || null, fetcher, config);

  useEffect(() => {
    if (error) {
      toast.error(error?.message || 'Unknown error');
    }
  }, [error]);

  return { error, ...rest };
};
