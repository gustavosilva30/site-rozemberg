import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type RevealDirection = 'up' | 'left' | 'right' | 'scale' | 'none';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  className?: string;
  threshold?: number;
}

const HIDDEN_TRANSFORM: Record<RevealDirection, string> = {
  up: 'translate3d(0, 22px, 0)',
  left: 'translate3d(-22px, 0, 0)',
  right: 'translate3d(22px, 0, 0)',
  scale: 'translate3d(0, 14px, 0) scale(0.97)',
  none: 'translate3d(0, 0, 0)',
};

export function Reveal({
  children,
  direction = 'up',
  delayMs = 0,
  className = '',
  threshold = 0.08,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05 && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [threshold]);

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translate3d(0, 0, 0) scale(1)' : HIDDEN_TRANSFORM[direction],
    transitionProperty: 'opacity, transform',
    transitionDuration: '600ms',
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDelay: visible ? `${delayMs}ms` : '0ms',
  };

  return (
    <div ref={ref} style={style} className={`reveal-block ${className}`}>
      {children}
    </div>
  );
}
