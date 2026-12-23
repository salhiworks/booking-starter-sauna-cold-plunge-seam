/**
 * The first screen's headline in two halves: hot, then cold. The cold half is what the owner put in *asterisks*;
 * without any, the headline is cut at its first comma, slash or full stop, or in the middle.
 * In each half a number with ° (190°, 4 °C) is set very large and the other words beside it small; a half with no
 * such number is set large as it is. The visible text, read in order, is always exactly the owner's headline.
 */
export interface Half {
  /** Text before the number (usually empty), the number, and the words after it. */
  before: string;
  figure: string;
  after: string;
  /** The longest of its lines, in characters: sizes the words-only setting. */
  length: number;
}

const FIGURE = /-?\d{1,3}\s?°[CF]?/;

function half(text: string): Half {
  const m = FIGURE.exec(text);
  const length = Math.max(4, text.trim().length);
  if (!m) return { before: '', figure: '', after: text, length };
  return { before: text.slice(0, m.index), figure: m[0], after: text.slice(m.index + m[0].length), length };
}

export function halves(title: string): { hot: Half; cold: Half; plain: string } {
  const plain = title.replace(/\*([^*]+)\*/g, '$1').replace(/\*/g, '');
  const em = /\*([^*]+)\*/.exec(title);
  let cut = -1;
  if (em) cut = title.slice(0, em.index).replace(/\*/g, '').length;
  if (cut <= 0 || cut >= plain.length) {
    const mark = /[,/.]\s/.exec(plain);
    if (mark) cut = mark.index + mark[0].length;
    else {
      // The space nearest the middle.
      const spaces = [...plain.matchAll(/\s/g)].map((s) => s.index + 1);
      const middle = plain.length / 2;
      cut = spaces.length ? spaces.reduce((a, b) => (Math.abs(b - middle) < Math.abs(a - middle) ? b : a)) : plain.length;
    }
  }
  return { hot: half(plain.slice(0, cut)), cold: half(plain.slice(cut)), plain };
}
