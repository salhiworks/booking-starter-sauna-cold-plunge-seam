import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** The question on one side of the line, the answer on the other. */
export function Questions({ values }: { values: SiteValues }) {
  const items = values['questions.items'].filter((item) => item.q && item.a);
  if (items.length === 0) return null;
  return (
    <section id="questions" className="asked" aria-labelledby="asked-title">
      <h2 id="asked-title" className="display">
        <Emphasis text={values['questions.title']} />
      </h2>
      <div className="asked__list">
        {items.map((item) => (
          <div className="asked__pair" key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
