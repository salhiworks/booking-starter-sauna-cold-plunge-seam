import { useCallback, useRef } from 'react';
import type { CSSProperties } from 'react';
import type { SiteValues } from '../lib/content';
import { useProgress } from '../lib/progress';
import { Emphasis } from './Emphasis';

const ROUNDS = 3;
/** Where the line between hot and cold runs across the drawing, in % of its height. */
const AXIS = 54;

const minutes = (text: string, fallback: number) => Math.min(60, Math.max(1, Number.parseInt(text, 10) || fallback));

type Point = [time: number, level: number];

/** The three rounds as two silhouettes, to scale. `along` puts time across (wide screens) or down (phones). */
function draw(h: number, c: number, r: number, along: 'x' | 'y') {
  const at = ([t, v]: Point) => (along === 'x' ? `${t.toFixed(2)} ${v.toFixed(2)}` : `${v.toFixed(2)} ${t.toFixed(2)}`);
  const hot: string[] = [];
  const cold: string[] = [];
  for (let i = 0; i < ROUNDS; i += 1) {
    const t = i * (h + c + r);
    const down = 100 - AXIS;
    // Heat climbs fast, then slowly. The water is one straight drop, and a quick way back.
    hot.push(`M${at([t, AXIS])}C${at([t + h * 0.1, AXIS * 0.42])} ${at([t + h * 0.45, AXIS * 0.1])} ${at([t + h, 0])}L${at([t + h, AXIS])}Z`);
    cold.push(`M${at([t + h, AXIS])}L${at([t + h, 100])}C${at([t + h + c * 0.22, AXIS + down * 0.55])} ${at([t + h + c * 0.5, AXIS + down * 0.12])} ${at([t + h + c, AXIS])}Z`);
  }
  return { hot: hot.join(''), cold: cold.join('') };
}

/** One session drawn to scale: twelve minutes above the line, two below it, ten on it. Three times. */
export function Session({ values }: { values: SiteValues }) {
  const figure = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const h = minutes(values['loop.hotMinutes'], 12);
  const c = minutes(values['loop.coldMinutes'], 2);
  const r = minutes(values['loop.restMinutes'], 10);
  const total = ROUNDS * (h + c + r);
  const onChange = useCallback(
    (p: number) => {
      if (clock.current) clock.current.textContent = String(Math.round(p * total));
    },
    [total],
  );
  useProgress(figure, { from: 0.8, to: 0.26, once: true, onChange });

  const pct = (t: number) => `${((t / total) * 100).toFixed(3)}%`;
  const at = (t: number) => ({ '--at': pct(t) }) as CSSProperties;
  const print = (
    <>
      <svg className="wave__draw wave__draw--x" viewBox={`0 0 ${total} 100`} preserveAspectRatio="none" focusable="false">
        <path className="wave__hot" d={draw(h, c, r, 'x').hot} />
        <path className="wave__cold" d={draw(h, c, r, 'x').cold} />
      </svg>
      <svg className="wave__draw wave__draw--y" viewBox={`0 0 100 ${total}`} preserveAspectRatio="none" focusable="false">
        <path className="wave__hot" d={draw(h, c, r, 'y').hot} />
        <path className="wave__cold" d={draw(h, c, r, 'y').cold} />
      </svg>
      <span className="wave__n wave__n--hot" style={{ '--at': pct(h) } as CSSProperties}>
        {h}
      </span>
    </>
  );
  return (
    <section id="session" className="loop" aria-labelledby="loop-title">
      <div className="loop__head">
        <h2 id="loop-title" className="display">
          <Emphasis text={values['loop.title']} />
        </h2>
        {values['loop.intro'] && <p className="lede">{values['loop.intro']}</p>}
      </div>
      <div className="wave" ref={figure} style={{ '--axis': `${AXIS}%`, '--total': total } as CSSProperties}>
        <div className="wave__base" aria-hidden="true">
          {print}
        </div>
        <div className="wave__clip" aria-hidden="true">
          <div className="wave__full">{print}</div>
        </div>
        <span className="wave__n wave__n--rest" aria-hidden="true" style={at(2 * (h + c) + r)}>
          {r}
        </span>
        <ol role="list" className="wave__words">
          <li className="wave__word wave__word--hot" style={{ ...at(0), '--room': pct(h) } as CSSProperties}>
            <h3>
              <span className="sr-only">{h} </span>minutes hot
            </h3>
            <p>{values['loop.hot']}</p>
          </li>
          <li className="wave__word" style={{ ...at(h + c), '--room': pct(h + r) } as CSSProperties}>
            <span className="wave__n wave__n--cold" aria-hidden="true">
              {c}
            </span>
            <h3>
              <span className="sr-only">{c} </span>minutes cold
            </h3>
            <p>{values['loop.cold']}</p>
          </li>
          <li className="wave__word" style={{ ...at(2 * (h + c) + r), '--room': pct(h + r) } as CSSProperties}>
            <h3>
              <span className="sr-only">{r} </span>minutes rest
            </h3>
            <p>{values['loop.rest']}</p>
          </li>
        </ol>
        <p className="wave__end" style={{ ...at(ROUNDS * (h + c) + (ROUNDS - 1) * r), '--room': pct(r) } as CSSProperties}>
          <strong>
            <span ref={clock}>{total}</span> minutes
          </strong>
          {values['loop.end']}
        </p>
      </div>
    </section>
  );
}
