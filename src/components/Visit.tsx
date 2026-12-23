import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

export function Visit({ values, business, opening, onRetry }: VisitProps) {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      {values['visit.photo'] && <Photo className="visit__photo" image={values['visit.photo']} sizes="(min-width: 900px) 46vw, 100vw" />}
      <div className="visit__body">
        <h2 id="visit-title" className="display">
          <Emphasis text={values['visit.title']} />
        </h2>
        {values['visit.note'] && <p className="lede">{values['visit.note']}</p>}
        <div className="visit__facts">
          <div>
            <h3>Where</h3>
            <Contact business={business} />
          </div>
          <div>
            <h3>When</h3>
            <OpenStatus opening={opening} />
            <Hours business={business} opening={opening} onRetry={onRetry} />
          </div>
        </div>
      </div>
    </section>
  );
}
