import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to emphasise them.';
const MINUTES = 'A number of minutes, 1 to 60. The drawing is to scale: it redraws itself.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Ember & Fjord', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The hot colour: buttons, bars and the hot half of the page. Text on it is chosen for you.', default: '#b8321a' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'Two photographs, one seam. Visitors drag the wooden handle up and down.',
      fields: [
        {
          type: 'text',
          id: 'hero.title',
          label: 'Headline',
          help: 'Two halves: the hot one first, the cold one in *asterisks*. A number with ° is set very large, the words beside it small.',
          default: '190° in the cedar, *39° in the water*',
          maxLength: 60,
          required: true,
        },
        {
          type: 'longText',
          id: 'hero.intro',
          label: 'Introduction',
          default: 'A wood-fired sauna, a cold plunge and a warm room with a window, in the North Loop. You book all of it, for up to four people.',
          maxLength: 200,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book the suite', maxLength: 24, required: true },
        { type: 'image', id: 'hero.hot', label: 'Hot photograph', help: 'Fills the screen behind the top half. Keep the subject in the upper right.', default: { src: '/photos/hot-1200.webp', alt: 'A black steel sauna stove heaped with glowing stones, steam rising against dark cedar boards', width: 1200, height: 675 }, aspectRatio: 1.77 },
        { type: 'image', id: 'hero.cold', label: 'Cold photograph', help: 'Fills the screen behind the bottom half. Keep the lower left dark and calm: the introduction sits there.', default: { src: '/photos/cold-1200.webp', alt: 'Clear plates of ice drifting on the black water of an indoor plunge pool', width: 1200, height: 675 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'loop',
      label: 'One session',
      description: 'The wave: three rounds of hot, cold and rest, drawn to scale.',
      fields: [
        { type: 'text', id: 'loop.title', label: 'Heading', help: EMPHASIS, default: 'Three times round.', maxLength: 40, required: true },
        { type: 'longText', id: 'loop.intro', label: 'Text', default: 'A rhythm to start from. Get out whenever you like, and leave out the water if today is not the day.', maxLength: 180 },
        { type: 'text', id: 'loop.hotMinutes', label: 'Minutes hot', help: MINUTES, default: '12', maxLength: 2, required: true },
        { type: 'longText', id: 'loop.hot', label: 'What happens hot', default: 'Top bench or lower. Ladle water on the stones and wait.', maxLength: 90 },
        { type: 'text', id: 'loop.coldMinutes', label: 'Minutes cold', help: MINUTES, default: '2', maxLength: 2, required: true },
        { type: 'longText', id: 'loop.cold', label: 'What happens cold', default: 'Down the steps, one hand on the rail, in to the shoulders if you can. Breathe out as you go.', maxLength: 150 },
        { type: 'text', id: 'loop.restMinutes', label: 'Minutes rest', help: MINUTES, default: '10', maxLength: 2, required: true },
        { type: 'longText', id: 'loop.rest', label: 'What happens at rest', default: 'A blanket, a glass of water, the bench by the window. Stay until you are properly warm again.', maxLength: 150 },
        { type: 'longText', id: 'loop.end', label: 'After the last round', default: 'Then a shower, dry socks, and out into the street.', maxLength: 100 },
      ],
    },
    {
      id: 'suite',
      label: 'The suite',
      description: 'Three rooms in one long picture, side by side. Visitors slide along it.',
      fields: [
        { type: 'text', id: 'suite.title', label: 'Heading', help: EMPHASIS, default: 'The door shuts and it is yours.', maxLength: 50, required: true },
        { type: 'image', id: 'suite.hot', label: 'Hot room', default: { src: '/photos/room-hot-1200.webp', alt: 'The cedar room: two deep tiers of benches, a bucket and ladle, towels, the stove glowing at the right', width: 1200, height: 675 }, aspectRatio: 1.77 },
        { type: 'text', id: 'suite.hotNote', label: 'Line on the hot room', default: 'The cedar room. Two benches, and the top one is the hot one.', maxLength: 90 },
        { type: 'image', id: 'suite.cold', label: 'Cold room', help: 'Tall picture.', default: { src: '/photos/room-cold-800.webp', alt: 'The plunge: a narrow pool of black water sunk in slate, a steel rail, one tall window', width: 800, height: 1067 }, aspectRatio: 0.75 },
        { type: 'text', id: 'suite.coldNote', label: 'Line on the cold room', default: 'The plunge. Stone steps, a rail, and a shower beside it.', maxLength: 90 },
        { type: 'image', id: 'suite.rest', label: 'Rest room', default: { src: '/photos/room-rest-1200.webp', alt: 'Two people wrapped in wool blankets on a cedar bench, seen from behind, watching snow fall outside a wide window', width: 1200, height: 675 }, aspectRatio: 1.77 },
        { type: 'text', id: 'suite.restNote', label: 'Line on the rest room', default: 'The window room. Blankets, a kettle, and nobody asking you to leave the bench.', maxLength: 90 },
      ],
    },
    {
      id: 'services',
      label: 'Sessions & prices',
      description: 'The words above your sessions. The sessions themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'Pay for the suite, not per head.', maxLength: 60, required: true },
        { type: 'longText', id: 'services.intro', label: 'Text', default: 'The price is the same for one person or four. Each bar is as long as the session.', maxLength: 160 },
      ],
    },
    {
      id: 'before',
      label: 'Before you come',
      description: 'What to bring, and who should ask a doctor first.',
      fields: [
        { type: 'text', id: 'before.title', label: 'Heading', help: EMPHASIS, default: 'Bring a swimsuit. We have the rest.', maxLength: 60, required: true },
        { type: 'longText', id: 'before.us', label: 'What is there', default: 'Towels, wool hats, soap, a kettle and glasses. The hat looks daft and works: it keeps the heat off your ears.', maxLength: 180 },
        { type: 'longText', id: 'before.you', label: 'What to bring or leave', default: 'Eat something small beforehand. Leave rings and necklaces at home, because metal gets hot.', maxLength: 180 },
        { type: 'image', id: 'before.photo', label: 'Photograph', help: 'Tall picture.', default: { src: '/photos/hats-900.webp', alt: 'Two felted wool sauna hats and a linen towel hanging on iron pegs', width: 900, height: 1200 }, aspectRatio: 0.75 },
        { type: 'text', id: 'doctor.title', label: 'Heading about asking a doctor', default: 'Some people should ask a doctor first.', maxLength: 60, required: true },
        { type: 'longText', id: 'doctor.text', label: 'Text about asking a doctor', default: 'Do that before you book if you are pregnant, have a heart condition or trouble with your blood pressure, or take medicine that changes how you handle heat. No alcohol before or during. If you feel dizzy, get out and sit down.', maxLength: 320 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Asked at the door', maxLength: 50, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions and answers',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 260, required: true },
          ],
          default: [
            { q: 'Will anyone else be in there?', a: 'No. One booking is the whole suite: the cedar room, the plunge, the shower and the window room. The next people arrive after you have gone.' },
            { q: 'How cold is 39°, really?', a: 'The first breath is the hard one. There are steps and a rail, so you can go in to the knees and come straight back out. That counts.' },
            { q: 'What do we wear?', a: 'Swimsuits. In the cedar room you sit on a towel, and we give you the towel.' },
            { q: 'Can I come on my own?', a: 'Yes. Keep the first round short, and tell someone where you are.' },
            { q: 'Can we bring a fifth person?', a: 'No. Four is what the top bench holds, and a fifth would be standing in the water.' },
            { q: 'What if I need another time?', a: 'Call or email and we will move you by hand if there is room. The website cannot change a booking.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Shall we light the stove?', maxLength: 48, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'It takes an hour to come up to heat. Pick your time and we will start without you.', maxLength: 180 },
        { type: 'image', id: 'book.cold', label: 'Cold photograph', default: { src: '/photos/snow-window-1200.webp', alt: 'Snow falling at dusk behind a frosted window', width: 1200, height: 675 }, aspectRatio: 1.77 },
        { type: 'image', id: 'book.hot', label: 'Hot photograph', default: { src: '/photos/ladle-1200.webp', alt: 'A hand tips a wooden ladle of water over glowing stones and steam bursts up', width: 1200, height: 675 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Look for the lamp on the side door.', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'It is down the side of the building, past the woodpile. Come ten minutes early and knock. We show you the stove, the rail and the shower, then leave you to it.', maxLength: 260 },
        { type: 'image', id: 'visit.photo', label: 'Photograph', help: 'Tall picture.', default: { src: '/photos/door-900.webp', alt: 'A cedar side door in an old brick warehouse, a lamp above it lighting the snow, birch logs stacked beside', width: 900, height: 1125 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { type: 'text', id: 'footer.tagline', label: 'Line', default: 'A wood-fired sauna and a cold plunge, for one party at a time.', maxLength: 90 },
        { type: 'image', id: 'footer.photo', label: 'Photograph', help: 'Behind the footer. Keep it dark.', default: { src: '/photos/footprints-1200.webp', alt: 'Wet barefoot prints crossing a dark slate floor', width: 1200, height: 675 }, aspectRatio: 1.77 },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Ember & Fjord · Private Sauna & Cold Plunge, Minneapolis', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A private wood-fired sauna and cold plunge suite in Minneapolis, for up to four people. See how a session goes, what it costs, and book your time online.', maxLength: 170, required: true },
      ],
    },
  ],
});
