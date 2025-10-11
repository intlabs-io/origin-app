import getError from '@/lib/utils/getError';

const debounce = <T extends unknown[], R>(
  func: (...args: T) => Promise<R> | R,
  delay: number,
  { leading }: { leading?: boolean } = {},
) => {
  let timerId: NodeJS.Timeout | undefined;
  let pendingPromise: Promise<R> | null = null;
  let resolvePromise: ((value: R | PromiseLike<R>) => void) | null = null;
  let rejectPromise: ((reason?: unknown) => void) | null = null;

  return (...args: T): Promise<R> => {
    if (!timerId && leading) {
      return Promise.resolve(func(...args));
    }

    if (timerId) {
      clearTimeout(timerId);
    }

    if (!pendingPromise) {
      pendingPromise = new Promise<R>((resolve, reject) => {
        resolvePromise = resolve;
        rejectPromise = reject;
      });
    }

    timerId = setTimeout(async () => {
      timerId = undefined;
      try {
        const result = await func(...args);
        resolvePromise?.(result);
      } catch (e) {
        rejectPromise?.(getError(e).message);
      } finally {
        pendingPromise = null;
        resolvePromise = null;
        rejectPromise = null;
      }
    }, delay);

    return pendingPromise;
  };
};

export default debounce;
