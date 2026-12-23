import type { Preset } from '@profitstudio/booking-engine';

/**
 * Ember & Fjord's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: the whole private suite (cedar room, plunge, shower, window room) for ONE party of up
 * to four people, for a fixed length, on the suite's one calendar. The price is for the suite, never per person,
 * and there are no seats to count. The buffer is the time to clean, refill and rebuild the fire.
 *
 * The engine opens every session at every open hour: it cannot keep one for mornings or evenings. So "Quiet
 * Morning" and "Late Circuit" are sold by what they ARE (a smaller fire and no music; lanterns and broth), and
 * the time of day is only ever a suggestion after "Good for:". No health promise anywhere.
 */
export const sitePreset = {
  id: 'sauna-cold-plunge',
  label: 'Sauna & Cold Plunge Suite',
  terminology: { customer: 'guest', customers: 'guests', booking: 'session', bookings: 'sessions' },
  previewBusiness: {
    name: 'Sample Sauna Suite',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(612) 555-0147', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 180, // the stove needs an hour, the host needs to get there
    maxAdvanceDays: 60,
    autoConfirm: true,
    requirePhone: true,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // Closed on Mondays: the plunge is emptied and scrubbed.
  workingHours: [
    { weekday: 2, start: '07:00', end: '21:30' },
    { weekday: 3, start: '07:00', end: '21:30' },
    { weekday: 4, start: '07:00', end: '21:30' },
    { weekday: 5, start: '07:00', end: '22:30' },
    { weekday: 6, start: '08:00', end: '22:30' },
    { weekday: 7, start: '08:00', end: '20:00' },
  ],
  // Shortest first: the page draws each session as a bar to scale, so this order makes the staircase.
  services: [
    {
      name: 'First Fire',
      description: 'Two easy rounds. We show you the stove, the rail and the shower before we leave you to it. Good for: a first time',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 9000,
      priceFrom: false,
    },
    {
      name: 'Quiet Morning',
      description: 'A smaller, gentler fire, no music, and coffee on the sill. Good for: the hour before work',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 7500,
      priceFrom: false,
    },
    {
      name: 'The Full Circuit',
      description: 'Three full rounds at your own pace, with time left to shower and dress. Good for: most people, most days',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 12500,
      priceFrom: false,
    },
    {
      name: 'Late Circuit',
      description: 'The same three rounds by lantern light, with a pot of hot broth waiting by the window. Good for: the end of a long day',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 14000,
      priceFrom: false,
    },
    {
      name: 'Long Winter',
      description: 'Long enough that nobody watches the clock. Extra wood by the stove and dry towels halfway through. Good for: four people who talk',
      durationMinutes: 120,
      bufferAfterMinutes: 30,
      priceCents: 16500,
      priceFrom: false,
    },
  ],
} satisfies Preset;
