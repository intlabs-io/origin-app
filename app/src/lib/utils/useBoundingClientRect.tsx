'use client';

import { useEffect, useState } from 'react';

export function useBoundingClientRect<T extends HTMLElement | null>(
  targetRef: React.RefObject<T>,
  forceUpdate?: unknown,
) {
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (!targetRef.current) return;
    const updateRect = () => {
      if (targetRef.current) {
        setRect(targetRef.current.getBoundingClientRect());
      }
    };

    updateRect(); // Get initial position

    // Observe changes in size
    const resizeObserver = new ResizeObserver(updateRect);
    if (targetRef.current) {
      resizeObserver.observe(targetRef.current);
    }

    // Listen for scroll & window resize (position might change)
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', updateRect);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', updateRect);
    };
    // we have to disable exhaustive-deps here because we want to update the
    // rect whenever targetRef.current changes, because targetRef doesn't
    // change when the DOM element loads, but targetRef.current does).
    // So, we need to list targetRef.current explicitly but the eslint rule
    // doesn't understand why we need both targetRef and targetRef.current
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetRef, targetRef.current, forceUpdate]);

  return rect;
}
