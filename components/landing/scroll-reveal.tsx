'use client';

import { useEffect, useRef, useState } from 'react';
import { anime, cubicBezier } from './anime';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  translateY?: number;
  blur?: boolean;
  scale?: number;
  as?: keyof JSX.IntrinsicElements;
};

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  translateY = 24,
  blur = true,
  scale = 1,
  as = 'div',
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const Tag = as as any;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            const params: any = {
              opacity: [0, 1],
              translateY: [translateY, 0],
              scale: [scale, 1],
              duration: 900,
              delay,
              easing: cubicBezier,
            };
            if (blur) params.filter = ['blur(12px)', 'blur(0px)'];
            anime(el, params);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay, translateY, blur, scale]);

  return (
    <Tag
      ref={ref as any}
      className={className}
      style={{
        opacity: visible ? undefined : 0,
        willChange: 'transform, opacity, filter',
      }}
    >
      {children}
    </Tag>
  );
}
