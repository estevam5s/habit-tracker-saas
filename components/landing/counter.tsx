'use client';

import { useEffect, useRef, useState } from 'react';
import { anime, easeOutExpo } from './anime';

type CounterProps = {
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
};

export function Counter({
  to,
  duration = 2000,
  suffix = '',
  prefix = '',
  decimals = 0,
  className = '',
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !done) {
          setDone(true);
          const obj = { val: 0 };
          anime(obj, {
            val: to,
            duration,
            easing: easeOutExpo,
            round: decimals === 0 ? 1 : Math.pow(10, decimals),
            update: () => {
              if (el) {
                el.textContent =
                  prefix +
                  obj.val.toLocaleString('pt-BR', {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals,
                  }) +
                  suffix;
              }
            },
          });
          obs.unobserve(el);
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration, suffix, prefix, decimals, done]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
