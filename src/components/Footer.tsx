import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';
import { Photo } from './Photo';

const YEAR = new Date().getFullYear();

export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="site-footer">
      {values['footer.photo'] && <Photo className="site-footer__photo" image={values['footer.photo']} sizes="max(100vw, 60rem)" />}
      <p className="site-footer__line">{values['footer.tagline']}</p>
      <nav aria-label="Footer">
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
          </li>
        </ul>
      </nav>
      <div className="site-footer__small">
        <p>
          © {YEAR} {name}
        </p>
        <a href="/admin/">Owner login</a>
        <Disclosure values={values} />
      </div>
    </footer>
  );
}
