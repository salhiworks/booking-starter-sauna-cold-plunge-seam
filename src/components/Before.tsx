import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** What to bring (cold half) and who should ask a doctor first (hot half), with the hats hanging across the seam. */
export function Before({ values }: { values: SiteValues }) {
  return (
    <section id="before" className="before" aria-labelledby="before-title">
      <div className="before__cold">
        <h2 id="before-title" className="display">
          <Emphasis text={values['before.title']} />
        </h2>
        <div className="before__text">
          {values['before.us'] && <p>{values['before.us']}</p>}
          {values['before.you'] && <p>{values['before.you']}</p>}
        </div>
      </div>
      <div className="before__hot">
        <h3>{values['doctor.title']}</h3>
        <p>{values['doctor.text']}</p>
      </div>
      {values['before.photo'] && <Photo className="before__photo" image={values['before.photo']} sizes="(min-width: 900px) 34vw, 72vw" />}
    </section>
  );
}
