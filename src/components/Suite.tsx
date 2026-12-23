import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** "The plunge. Stone steps, a rail…" → the room's name and the rest of the line. */
function named(note: string): { name: string; text: string } {
  const m = /^([^.]{2,40})\.\s*(.*)$/s.exec(note.trim());
  return m ? { name: m[1], text: m[2] } : { name: note.trim(), text: '' };
}

/**
 * The three rooms wall to wall in one long picture. It is an ordinary sideways scroller (finger, trackpad, keys);
 * a mouse can also drag it, and the three room names below it go straight to a room.
 */
export function Suite({ values }: { values: SiteValues }) {
  const strip = useRef<HTMLDivElement>(null);
  const [here, setHere] = useState(0);
  const rooms = (
    [
      ['hot', values['suite.hot'], values['suite.hotNote']],
      ['cold', values['suite.cold'], values['suite.coldNote']],
      ['rest', values['suite.rest'], values['suite.restNote']],
    ] as [string, SiteImage | null, string][]
  ).filter(([, image, note]) => image || note);

  const walls = () => [...(strip.current?.querySelectorAll<HTMLElement>('.room') ?? [])];

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    let frame = 0;
    const look = () => {
      frame = 0;
      const middle = el.scrollLeft + el.clientWidth / 2;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const list = walls();
      const i = end ? list.length - 1 : list.findIndex((room) => room.offsetLeft + room.offsetWidth > middle);
      setHere(Math.max(0, i));
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(look);
    };
    el.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);

  const goTo = useCallback((i: number) => {
    const el = strip.current;
    const room = walls()[i];
    if (!el || !room) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: room.offsetLeft + room.offsetWidth / 2 - el.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' });
  }, []);

  // A mouse has no swipe: let it pull the picture along.
  const pull = useRef<{ x: number; left: number } | null>(null);
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    pull.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.held = '';
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (pull.current) e.currentTarget.scrollLeft = pull.current.left - (e.clientX - pull.current.x);
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    pull.current = null;
    delete e.currentTarget.dataset.held;
  };

  return (
    <section id="suite" className="suite" aria-labelledby="suite-title">
      <div
        className="suite__strip"
        ref={strip}
        tabIndex={0}
        role="group"
        aria-label="The rooms, side by side. Scroll sideways."
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <h2 id="suite-title" className="display suite__title">
          <Emphasis text={values['suite.title']} />
        </h2>
        {rooms.map(([id, image, note]) => {
          const { name, text } = named(note);
          return (
            <figure className={`room room--${id}`} key={id}>
              {image && (
                <Photo
                  image={image}
                  sizes={id === 'cold' ? '(min-width: 900px) 68svh, 84vw' : '(min-width: 900px) 156svh, 150vw'}
                />
              )}
              <figcaption>
                <strong>{name}</strong>
                {text && <span>{text}</span>}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <ul role="list" className="suite__rooms">
        {rooms.map(([id, , note], i) => (
          <li key={id}>
            <button type="button" onClick={() => goTo(i)} aria-current={here === i ? 'true' : undefined}>
              {named(note).name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
