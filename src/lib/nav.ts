/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#session', label: 'One session' },
  { href: '#suite', label: 'The suite' },
  { href: '#services', label: 'Prices' },
  { href: '#before', label: 'Before you come' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];
