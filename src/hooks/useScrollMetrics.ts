import { useEffect, useState } from 'react';
import { computeScrollProgress, resolveActiveSection } from '../utils/motion';

export interface ScrollMetrics {
  progress: number;
  scrollY: number;
  isScrolled: boolean;
  activeSection: string;
}

export function useScrollMetrics(sectionIds: string[]): ScrollMetrics {
  const [metrics, setMetrics] = useState<ScrollMetrics>({
    progress: 0,
    scrollY: 0,
    isScrolled: false,
    activeSection: '',
  });

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;
      const progress = computeScrollProgress(scrollY, docHeight, viewportHeight);

      let activeSection = '';
      if (scrollY > 180) {
        const positions = sectionIds
          .map((id) => {
            const el = document.getElementById(id);
            return el ? { id, top: el.getBoundingClientRect().top } : null;
          })
          .filter((entry): entry is { id: string; top: number } => entry !== null);

        activeSection = resolveActiveSection(positions, 180);
      }

      setMetrics((prev) => {
        if (
          Math.abs(prev.progress - progress) < 0.001 &&
          prev.isScrolled === (scrollY > 24) &&
          prev.activeSection === activeSection &&
          Math.abs(prev.scrollY - scrollY) < 2
        ) {
          return prev;
        }
        return {
          progress,
          scrollY,
          isScrolled: scrollY > 24,
          activeSection,
        };
      });
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [sectionIds]);

  return metrics;
}
