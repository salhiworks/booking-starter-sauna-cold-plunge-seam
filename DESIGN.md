# Design: Seam

Ember & Fjord, a fictional private sauna and cold plunge suite in Minneapolis. One party books the whole place.

## The idea

A sauna visit is one hard edge crossed again and again. So the site is cut by one: two photographs of the same size, hot over cold, and a birch ladle handle lying on the line between them. The visitor can take the handle and move the line. The headline is printed on both photographs in the other half's colour, so every letter changes temperature exactly where the line crosses it.

Everything else on the page is that line again: the axis of the session chart, the end of each price bar, the join between "bring" and "ask a doctor", the vertical rule between question and answer, the edge the evening snow and the lit stove share above the last Book button, and the strip that turns red as a booking is filled in.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Ember | `#b8321a` (`--accent`, the owner's colour) | Buttons, hot bars, hot time in the chart. White text on it: 6:1 |
| Ember lit | made from the accent (`--ember-lit`) | Very large type on black water, fine marks on charcoal. Never small text |
| Glacier | `#a9cfdc` | Cold bars, cold time, type on the hot photograph, the booking summary. Charcoal text on it |
| Snow | `#f4f7f7` | Page ground |
| Charcoal | `#1b1d1f` | Text, header, questions |

Hot and cold are flat fields. They meet at a straight edge and are never blended into each other.

## Type

- **Sofia Sans Extra Condensed, 800**: headings, prices, service names, figures. Tight lines (0.85 to 0.95), sentence case.
- **Sofia Sans**: everything that is read, 16 to 21 px.
- Figures use lining, proportional numerals. The font's figures are 0.655 em high, and the first screen relies on it: the box of a number is exactly one figure tall, so its feet stand on the line.

## Composition

1. **First screen**: the seam at 54 % (50 % on phones, 46 % on short ones). 190° stands on it, 39° hangs under it. The words sit under each degree sign. The introduction and Book are at the bottom left, in the dark part of the water.
2. **One session**: three rounds drawn to scale. Hot time rises, cold time drops, rest is empty paper. The chart's proportions are the owner's own minutes. On a phone it turns to run down the page.
3. **The suite**: the three rooms wall to wall in one long picture, scrolled sideways.
4. **Prices**: bars as long as the session. Text that runs past the end of a bar changes colour there.
5. **Before you come** and **Ask a doctor**: cold field over hot field, one photograph across the join.
6. **Questions**: right-aligned question, line, left-aligned answer.
7. **Book**: snow above, stove below, the heading cut in two. The cut settles as it is scrolled into view.
8. **Visit**, then wet footprints leaving across the slate.

## The signature, exactly

- `src/lib/seam.ts` moves only `transform`. The upper photograph is an exact copy of the stage, clipped and pushed back by the same amount, so the two prints of the headline always coincide.
- Mouse: take the handle, or the line anywhere along it. Let go while moving and it coasts, slows and stops. Past either end it stretches like a rope and springs back. The handle leans a few degrees with speed.
- Finger: only the handle drags. A swipe anywhere else, on the line too, scrolls the page.
- Keyboard: the handle is a real slider. Arrow keys, Page Up and Down, Home and End. It says "42% hot, 58% cold".
- Untouched, it moves once by itself after 2.4 seconds to show that it can, then rests. Not after a scroll, not with reduced motion.
- A screen reader gets one `h1`, "190° in the cedar, 39° in the water". The upper print is hidden from it.

## Motion

The seam, the chart filling once as it is read, the cut through the last heading following the scroll, bars reaching the far edge under the pointer. Nothing loops and nothing fades up. With reduced motion everything is drawn finished.

## Keep it this way

- One hard horizontal edge per section at most. No diagonal, no wave, no soft blend between hot and cold.
- No rounded corners, no shadows on the page (the handle lies on the photographs, so it has one), no icons in rows, no small label above a heading.
- Hot photographs keep the subject in the upper right, cold ones keep the lower left dark. The type needs both.
- Do not write temperatures as a promise. They are what the thermometer reads.
- No health claims. The page says what happens and who should ask a doctor.
- After a booking the window shows the ladle over the stove. That picture is named in `src/styles/site.css` ("Booked: the stove is lit").

## Review rounds

1. **First screen.** The figures were too wide and the degree sign was cut on phones; round figures crossed the line by a sliver; the comma dipped into the water; the arrows burnt into the handle were too faint. Changed to proportional figures, optical shifts for round and flat feet, words raised, arrows redrawn.
2. **The whole page.** The chart was split by the fold at 1440, and its labels were timid. The rooms were cropped to bare wall on phones. The question heading was off the axis. The last photograph hid its ladle behind the heading. The footer text covered the footprints. All recomposed.
3. **In use and at the edges.** The seam was dragged, thrown, swiped and typed. When both halves were one colour the two numbers touched on phones: air added. At 1024 the introduction ran into the 39; on short and sideways phones it covered it: three more arrangements. The window room's caption was cut off on phones: captions now stay in view while their room does.
4. **The booking window.** The large type was not reaching it (its stylesheet loads later), so it looked like any form. Now it carries the display face, the seam as a progress strip, and the lit stove when the booking is made. A broken sentence in the empty summary was fixed by renaming the first step.
5. **Other people's words.** A headline without numbers ran into the introduction on computers; a long session name touched the edges of its bar; the questions opened with an empty dark half. Word headlines now have their own size, bars grow with their text, the questions start higher. Phones on 1x screens were fetching both first-screen photographs twice: fixed, about 200 KB less.
6. **With the demo bar showing.** The Live Demo's floating bar covered the first Book button at most sizes, and the review pictures hide that bar, so it had gone unseen. In the demo only, the button and introduction now sit above it; a real site keeps the original position.
