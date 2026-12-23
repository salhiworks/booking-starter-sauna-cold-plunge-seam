import type { CSSProperties } from 'react';
import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { halves } from '../lib/headline';
import type { Half } from '../lib/headline';
import type { Resource } from '../lib/resource';
import { useSeam } from '../lib/seam';
import { ordered } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import type { OpeningInfo } from '../lib/useOpening';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

const HANDLE = PHOTO_VARIANTS['/photos/handle-450.webp'];
const PHONE = '(orientation: portrait)';
// Phone sizes are plain lengths: some browsers read svh wrongly while preloading and would fetch both photographs twice.

/**
 * The first screen: two photographs of the same size, cut by one seam. The headline is printed on both, in the
 * other half's colour, so every letter changes colour exactly where the seam crosses it. The real <h1> is the
 * lower print; the upper one is a copy for the eyes only. The seam: src/lib/seam.ts.
 */
export function Hero({ values, services, business, opening, onBook }: HeroProps) {
  const { stage, handle, line, range } = useSeam();
  const { hot, cold } = halves(values['hero.title']);
  const first = services.status === 'ready' ? (ordered(services.data)[0] ?? null) : null;
  const next = useNextTime(business, first);
  const words = (
    <>
      <Words half={hot} side="hot" />
      <Words half={cold} side="cold" />
    </>
  );
  return (
    <section id="top" className="hero" aria-labelledby="hero-title" ref={stage}>
      <div className="hero__layer hero__layer--cold">
        {values['hero.cold'] && <Photo image={values['hero.cold']} sizes="max(100vw, 178svh)" priority small={{ key: '/photos/cold-tall-780.webp', media: PHONE, sizes: '(min-width: 600px) 110vw, 540px' }} />}
        <h1 id="hero-title" className="hero__title">
          {words}
        </h1>
      </div>
      <div className="hero__clip">
        <div className="hero__layer hero__layer--hot">
          {values['hero.hot'] && <Photo image={values['hero.hot']} sizes="max(100vw, 178svh)" priority small={{ key: '/photos/hot-tall-780.webp', media: PHONE, sizes: '(min-width: 600px) 110vw, 540px' }} />}
          <div className="hero__title" aria-hidden="true">
            {words}
          </div>
        </div>
      </div>

      <div className="hero__foot">
        {values['hero.intro'] && <p className="hero__intro">{values['hero.intro']}</p>}
        <div className="hero__act">
          <a className="btn" href="#book" onClick={bookLink(onBook)}>
            {values['hero.cta']}
          </a>
          {next && business && (
            <p className="hero__next">
              Next free
              <strong>
                {next.date === opening.today ? 'Today' : formatDate(next.date, business.locale, { weekday: 'long' })}, {formatClockTime(next.slot.time, business.locale)}
              </strong>
            </p>
          )}
        </div>
      </div>

      <div className="hero__line" ref={line} aria-hidden="true" />
      <div className="hero__handle" ref={handle}>
        <input
          ref={range}
          type="range"
          min={12}
          max={86}
          step={2}
          defaultValue={50}
          aria-orientation="vertical"
          aria-label="Slide the line between the hot and the cold photograph"
        />
        <div className="hero__wood" aria-hidden="true">
          <picture>
            <source type="image/avif" srcSet={HANDLE?.avif} sizes="(orientation: portrait) 240px, 380px" />
            <img src="/photos/handle-450.webp" alt="" width={450} height={141} draggable={false} decoding="async" />
          </picture>
          <svg className="hero__burn" viewBox="0 0 12 30" focusable="false">
            <path d="M1.5 9.5 6 4l4.5 5.5M1.5 20.5 6 26l4.5-5.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
          </svg>
        </div>
      </div>
    </section>
  );
}

function Words({ half, side }: { half: Half; side: 'hot' | 'cold' }) {
  return (
    <span className={`half half--${side}${half.figure ? '' : ' half--words'}`} style={{ '--length': half.length } as CSSProperties}>
      {half.figure ? (
        <>
          {half.before && <span className="half__before">{half.before}</span>}
          <span className="half__figure">
            {half.figure.replace(/°$/, '')}
            {half.figure.endsWith('°') && <span className="half__degree">°</span>}
          </span>
          <span className="half__after">{half.after}</span>
        </>
      ) : (
        half.after
      )}
    </span>
  );
}
