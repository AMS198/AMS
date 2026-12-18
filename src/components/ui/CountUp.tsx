'use client';

import { useState, useEffect, useRef } from 'react';

interface CountUpProps {
  value: string; // e.g., "10+", "200+", "98%"
  duration?: number;
}

/**
 * Renders the verified target value immediately during SSR (never 0+) and performs
 * a subtle upward roll animation from ~65% to 100% once visible in the client viewport.
 */
export default function CountUp({ value, duration = 1200 }: CountUpProps) {
  const numericPart = value.replace(/[^0-9]/g, '');
  const target = parseInt(numericPart, 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  const [count, setCount] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const startVal = Math.max(1, Math.floor(target * 0.65));

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.disconnect();

          let startTimestamp: number | null = null;
          const animate = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentCount = Math.round(startVal + progress * (target - startVal));
            setCount(currentCount);

            if (progress < 1) {
              window.requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return (
    <span ref={containerRef} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}
