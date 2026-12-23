import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

/**
 * THE SEAM: one horizontal cut between two full-size layers (hot above, cold below), and a wooden handle that
 * drags it. Everything it draws hangs on two CSS variables it writes on the stage:
 *   --seam  0…1, where the cut is (1 = the bottom). Until someone touches it, it is not written at all and the
 *           stage's own CSS value (--rest) stands, so the page is right without JavaScript and after a rotation.
 *   --lean  how far the handle leans while it is pulled, in degrees.
 * Only transforms read them, so a drag never lays out or paints the page.
 *
 * Touch: the handle alone has `touch-action: none`. The photographs keep the browser's own scrolling: a swipe
 * on them scrolls the page. A mouse may also take hold of the cut itself anywhere along its length.
 * Keyboard and screen readers: a real <input type="range"> (the cold share of the picture, in %).
 */
const MIN = 0.14;
const MAX = 0.88;
/** How much of a pull past the end is followed, like something on a short rope. */
const ROPE = 0.22;

type Mode = 'still' | 'held' | 'coasting' | 'gliding';

export interface SeamRefs {
  stage: RefObject<HTMLElement | null>;
  handle: RefObject<HTMLDivElement | null>;
  line: RefObject<HTMLDivElement | null>;
  range: RefObject<HTMLInputElement | null>;
}

export const shareText = (seam: number) => {
  const cold = Math.round((1 - seam) * 100);
  return `${100 - cold}% hot, ${cold}% cold`;
};

export function useSeam(): SeamRefs {
  const stage = useRef<HTMLElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = stage.current;
    const grip = handle.current;
    const cut = line.current;
    const input = range.current;
    if (!el || !grip || !cut || !input) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const rest = () => Number.parseFloat(getComputedStyle(el).getPropertyValue('--rest')) || 0.5;

    let mode: Mode = 'still';
    let touched = false;
    let at = rest();
    let speed = 0; // per second, in stage heights
    let target = at;
    let lean = 0;
    let frame = 0;
    let last = 0;
    let offset = 0;
    let trail: { t: number; y: number }[] = [];

    const draw = () => {
      const h = el.clientHeight || 1;
      const dpr = window.devicePixelRatio || 1;
      el.style.setProperty('--seam', String(Math.round(at * h * dpr) / (h * dpr)));
      el.style.setProperty('--lean', lean.toFixed(3));
      const shown = Math.min(MAX, Math.max(MIN, at));
      if (document.activeElement !== input || mode !== 'gliding') input.value = String(Math.round((1 - shown) * 100));
      input.setAttribute('aria-valuetext', shareText(shown));
    };

    const run = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - last) / 1000));
      last = now;
      let busy = false;
      if (mode === 'coasting') {
        // Friction, then a firm stop at either end.
        speed *= Math.exp(-dt / 0.16);
        const past = at < MIN ? at - MIN : at > MAX ? at - MAX : 0;
        if (past) speed += (-past * 260 - speed * 26) * dt;
        at += speed * dt;
        busy = Math.abs(speed) > 0.004 || Math.abs(past) > 0.0006;
        if (!busy) at = Math.min(MAX, Math.max(MIN, at));
      } else if (mode === 'gliding') {
        // A spring just short of critical: it arrives, and leans into the stop once.
        const k = touched ? 190 : 62;
        const c = touched ? 25 : 8.2;
        for (let i = 0; i < 4; i += 1) {
          speed += ((target - at) * k - speed * c) * (dt / 4);
          at += speed * (dt / 4);
        }
        busy = Math.abs(speed) > 0.0025 || Math.abs(target - at) > 0.0006;
        if (!busy) at = target;
      }
      // The handle trails behind the hand and settles when it stops.
      const want = Math.max(-3.2, Math.min(3.2, speed * -2.6));
      lean += (want - lean) * (1 - Math.exp(-dt / 0.07));
      if (mode === 'held') speed *= Math.exp(-dt / 0.09);
      if (Math.abs(lean) > 0.02 || Math.abs(want) > 0.02) busy = true;
      else lean = 0;
      if (!busy && mode !== 'held') mode = 'still';
      draw();
      frame = busy || mode === 'held' ? requestAnimationFrame(run) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(run);
    };

    const glideTo = (value: number) => {
      target = Math.min(MAX, Math.max(MIN, value));
      if (calm.matches) {
        at = target;
        speed = 0;
        mode = 'still';
        draw();
        return;
      }
      mode = 'gliding';
      wake();
    };

    const yOf = (e: PointerEvent) => (e.clientY - el.getBoundingClientRect().top) / (el.clientHeight || 1);

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || (e.currentTarget === cut && e.pointerType !== 'mouse')) return;
      e.preventDefault(); // no text selection, no picture drag
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      if (!touched) at = mode === 'still' ? rest() : at;
      touched = true;
      mode = 'held';
      speed = 0;
      offset = yOf(e) - at;
      trail = [{ t: e.timeStamp, y: at }];
      el.dataset.held = '';
      input.focus({ preventScroll: true });
      input.dataset.pointer = '';
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (mode !== 'held') return;
      const y = yOf(e) - offset;
      at = y < MIN ? MIN - (MIN - y) * ROPE : y > MAX ? MAX + (y - MAX) * ROPE : y;
      trail.push({ t: e.timeStamp, y: at });
      while (trail.length > 2 && e.timeStamp - trail[0].t > 90) trail.shift();
      const dt = (e.timeStamp - trail[0].t) / 1000;
      if (dt > 0.004) speed = (at - trail[0].y) / dt;
      if (calm.matches) speed = 0;
    };
    const onUp = (e: PointerEvent) => {
      if (mode !== 'held') return;
      delete el.dataset.held;
      const idle = e.timeStamp - (trail[trail.length - 1]?.t ?? 0);
      if (calm.matches || idle > 90 || e.type === 'pointercancel') speed = 0;
      speed = Math.max(-2.4, Math.min(2.4, speed));
      if (calm.matches) {
        at = Math.min(MAX, Math.max(MIN, at));
        mode = 'still';
      } else mode = 'coasting';
      wake();
    };
    const onRange = () => {
      touched = true;
      delete input.dataset.pointer;
      glideTo(1 - Number(input.value) / 100);
    };
    const onKey = () => delete input.dataset.pointer;

    for (const part of [grip, cut]) {
      part.addEventListener('pointerdown', onDown);
      part.addEventListener('pointermove', onMove);
      part.addEventListener('pointerup', onUp);
      part.addEventListener('pointercancel', onUp);
    }
    input.addEventListener('input', onRange);
    input.addEventListener('keydown', onKey);
    input.value = String(Math.round((1 - at) * 100));
    input.setAttribute('aria-valuetext', shareText(at));

    // One small nudge, so the cut shows it can move: only if nobody has touched or scrolled anything yet.
    const nudge = window.setTimeout(() => {
      if (touched || calm.matches || window.scrollY > 8 || document.hidden || document.querySelector('dialog[open]')) return;
      at = rest();
      target = at;
      speed = -0.42;
      mode = 'gliding';
      wake();
    }, 2400);

    const size = new ResizeObserver(() => {
      if (touched) draw();
      else if (mode === 'still') {
        at = rest();
        el.style.removeProperty('--seam');
      }
    });
    size.observe(el);

    return () => {
      window.clearTimeout(nudge);
      if (frame) cancelAnimationFrame(frame);
      size.disconnect();
      for (const part of [grip, cut]) {
        part.removeEventListener('pointerdown', onDown);
        part.removeEventListener('pointermove', onMove);
        part.removeEventListener('pointerup', onUp);
        part.removeEventListener('pointercancel', onUp);
      }
      input.removeEventListener('input', onRange);
      input.removeEventListener('keydown', onKey);
    };
  }, []);

  return { stage, handle, line, range };
}
