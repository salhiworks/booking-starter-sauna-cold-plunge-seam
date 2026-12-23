/**
 * The three surfaces the owner's accent colour has to work on (src/lib/accent.ts measures it at run time):
 * the darkest PALE surface that carries small accent text, the DARK surface that carries it, and the two
 * text colours a filled accent button may carry (the more readable one is used).
 */
export const PALETTE = {
  pale: '#f4f7f7',
  dark: '#1b1d1f',
  onAccent: ['#1b1d1f', '#ffffff'],
} as const;
