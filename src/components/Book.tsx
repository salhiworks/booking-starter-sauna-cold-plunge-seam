import { useRef } from 'react';
import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import { useProgress } from '../lib/progress';
import type { Resource } from '../lib/resource';
import { plainText } from '../lib/text';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The first screen turned over: snow above, fire below. Here the page's own scrolling moves the seam, up through
 * the invitation. #book, #book-title and <BookingFallback> stay: every Book link lands here while booking is off.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const stage = useRef<HTMLElement>(null);
  useProgress(stage, { from: 0.85, to: 0 });
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  const title = <Emphasis text={values['book.title']} />;
  return (
    <section
      id="book"
      className="invite"
      aria-labelledby="book-title"
      ref={stage}
      style={{ '--length': Math.max(8, plainText(values['book.title']).length) } as CSSProperties}
    >
      <div className="invite__layer invite__layer--hot">
        {values['book.hot'] && <Photo image={values['book.hot']} sizes="max(100vw, 178svh)" />}
        <h2 id="book-title" className="invite__title">
          {title}
        </h2>
      </div>
      <div className="invite__clip" aria-hidden="true">
        <div className="invite__layer invite__layer--cold">
          {values['book.cold'] && <Photo image={{ ...values['book.cold'], alt: '' }} sizes="max(100vw, 178svh)" />}
          <div className="invite__title">{title}</div>
        </div>
      </div>
      <div className="invite__foot">
        {ready ? (
          <>
            {values['book.intro'] && <p>{values['book.intro']}</p>}
            <a className="btn btn--big" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {last && <p className="invite__last">{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
