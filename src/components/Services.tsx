import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The sessions as bars: each is as long as the session, against the longest one. The row is printed twice, dark
 * on the page and light on the bar, so the words change colour where the bar ends. Pointing at a row pulls its
 * bar across. Names, lengths and prices are the engine's.
 */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const longest = Math.max(1, ...list.map((s) => s.durationMinutes));
  return (
    <section id="services" className="prices" aria-labelledby="services-title">
      <div className="prices__head">
        <h2 id="services-title" className="display">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.intro'] && <p className="lede">{values['services.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <div className="prices__note">
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn't load the sessions just now.</p>
          </Notice>
        </div>
      )}
      {services.status === 'ready' && list.length === 0 && <p className="prices__note">The sessions will be listed here soon.</p>}
      {list.length > 0 && (
        <ul role="list" className="bars">
          {list.map((s, i) => {
            const { lead, goodFor } = splitDescription(s.description);
            const words = (real: boolean) => (
              <>
                {real ? <h3 className="bar__name">{s.name}</h3> : <span className="bar__name">{s.name}</span>}
                <span className="bar__about">
                  {lead}
                  {goodFor && <span className="bar__for">Good for {goodFor[0].toLowerCase() + goodFor.slice(1)}.</span>}
                </span>
                <span className="bar__terms">
                  <span className="bar__length">
                    {real ? (
                      <>
                        <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                      </>
                    ) : (
                      durationLabel(s.durationMinutes)
                    )}
                  </span>
                  <span className="bar__price">{priceLabel(s, locale)}</span>
                </span>
                {real ? (
                  <a className="bar__book" href="#book" onClick={bookLink(onBook, s.id)}>
                    Book<span className="sr-only"> {s.name}</span>
                  </a>
                ) : (
                  <span className="bar__book">Book</span>
                )}
              </>
            );
            return (
              <li key={s.id} className={`bar bar--${i % 2 ? 'cold' : 'hot'}`} style={{ '--len': (s.durationMinutes / longest).toFixed(4) } as CSSProperties}>
                <div className="bar__row">{words(true)}</div>
                <div className="bar__clip" aria-hidden="true">
                  <div className="bar__row">{words(false)}</div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
