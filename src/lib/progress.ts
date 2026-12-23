import { useEffect } from 'react';
import type { RefObject } from 'react';

interface ProgressOptions {
  /** Where the element's top is when it starts and when it is finished, in screen heights from the top. */
  from: number;
  to: number;
  /** Never run backwards (a drawing stays drawn). */
  once?: boolean;
  onChange?: (p: number) => void;
}

/**
 * Writes `--p` (0…1) on an element as it travels up the screen. Only transforms read it.
 * Under reduced motion it is simply 1 from the start, which is also the value the CSS falls back to.
 */
export function useProgress(ref: RefObject<HTMLElement | null>, { from, to, once = false, onChange }: ProgressOptions): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let best = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      const top = el.getBoundingClientRect().top / vh;
      let p = Math.min(1, Math.max(0, (from - top) / (from - to)));
      if (once) p = best = Math.max(best, p);
      el.style.setProperty('--p', p.toFixed(4));
      onChange?.(p);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [ref, from, to, once, onChange]);
}
