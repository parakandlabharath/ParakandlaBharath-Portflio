import { useEffect, useState, type RefObject } from 'react';
import { clamp, mapScrollProgress } from '../utils/portfolioLogic';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setProgress(0.5);
      return;
    }

    let rafId = 0;
    let current = 0;
    let target = 0;
    let initialized = false;

    const getTarget = () => {
      const el = ref.current;
      if (!el) return current;
      const rect = el.getBoundingClientRect();
      return mapScrollProgress(rect.top, rect.height, window.innerHeight);
    };

    const tick = () => {
      rafId = 0;
      const delta = target - current;
      if (Math.abs(delta) < 0.0008) {
        current = target;
        setProgress(current);
        return;
      }
      current += delta * 0.14;
      setProgress(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const update = () => {
      target = getTarget();
      if (!initialized) {
        initialized = true;
        current = target;
        setProgress(current);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ref, reducedMotion]);

  return progress;
}

export function usePageScrollProgress(): number {
  const [progress, setProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setProgress(0);
      return;
    }

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      const next = clamp(window.scrollY / maxScroll, 0, 1);
      setProgress((prev) => (Math.abs(prev - next) > 0.002 ? next : prev));
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reducedMotion]);

  return progress;
}
