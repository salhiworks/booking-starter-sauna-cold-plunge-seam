/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the suite',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the host',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'us',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the suite’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'session',
  bookings: 'sessions',
  aBooking: 'a session',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Session', title: 'Choose your session' },
    time: { label: 'Day and time', title: 'When should it be hot?' },
    details: { label: 'Your details', title: 'Who is coming?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price for the suite',
  /** Said under a price that is not free. */
  payNote: 'One to four people. Paid when you arrive, not online.',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before your session',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: 'One name is enough. It is the one we will ask for at the door.',
  phoneHint: 'Only used if we need to reach you about this session.',
  notesLabel: 'Anything we should know',
  notesHint: 'How many of you are coming, for example. Please leave out health and card details.',

  /** Buttons. */
  confirmButton: 'Confirm my session',
  requestButton: 'Send my request',
  againButton: 'Book another session',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while we check the calendar',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the host',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(_serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  return 'Bring a swimsuit and leave jewelry at home. Come ten minutes early to the side door, under the lamp.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'full',
  picker: 'cards',
};
