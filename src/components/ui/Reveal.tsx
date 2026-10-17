'use client';
import { useEffect, useRef, ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function Reveal({ children, delay = 0, className = '', style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Mark as JS-enabled for CSS class
    document.documentElement.classList.add('js');
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          obs.disconnect();
        }
      },
      { rootMargin: '-12% 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rv ${className}`}
      style={{ '--delay': `${delay}ms`, ...style } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

interface RevealGroupProps {
  children: ReactNode[];
  stagger?: number;
  className?: string;
}

export function RevealGroup({ children, stagger = 70, className = '' }: RevealGroupProps) {
  return (
    <>
      {(children as ReactNode[]).map((child, i) => (
        <Reveal key={i} delay={Math.min(i, 5) * stagger} className={className}>
          {child}
        </Reveal>
      ))}
    </>
  );
}
