'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number;
  decimals?: number;
  startOnMount?: boolean;
}

export function useCountUp({ end, duration = 1500, decimals = 0, startOnMount = false }: UseCountUpOptions) {
  const [value, setValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const frameRef = useRef<number>(0);

  const start = useCallback(() => {
    if (hasStarted) return;
    setHasStarted(true);

    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(parseFloat((eased * end).toFixed(decimals)));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };
    frameRef.current = requestAnimationFrame(animate);
  }, [end, duration, decimals, hasStarted]);

  useEffect(() => {
    if (startOnMount) {
      start();
      return;
    }

    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(end);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [start, startOnMount, end]);

  return { value, ref, start };
}

// Simple standalone component for count-up display
export function CountUpNumber({ end, duration = 1500, decimals = 0, className }: {
  end: number;
  duration?: number;
  decimals?: number;
  className?: string;
}) {
  const { value, ref } = useCountUp({ end, duration, decimals });
  return <span ref={ref as React.RefObject<HTMLSpanElement>} className={className}>{value.toLocaleString()}</span>;
}
