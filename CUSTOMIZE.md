# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this sauna & cold plunge suite website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Chicago>
Spelling and currency: <e.g. en-US, USD>
What the visitor books, in a few words: <e.g. a barrel sauna and a cold tub in a back garden>
Your real temperatures, hot and cold: <e.g. 185° and 45°>
The most people one booking allows: <e.g. four>
What is there and what to bring: <e.g. towels and robes are there, bring a swimsuit>
How people find the door: <e.g. through the gate, second building on the left>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button
   - One session: heading, text, minutes hot, what happens hot, minutes cold, what happens cold, minutes rest, what happens at rest, after the last round
   - The suite: heading, line on the hot room, line on the cold room, line on the rest room
   - Sessions & prices: heading, text
   - Before you come: heading, what is there, what to bring or leave, heading about asking a doctor, text about asking a doctor
   - Questions: heading, questions and answers
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page makes no health claim for heat or cold water and claims no certificates, inspections, awards or years of trading. If your suite must display licences, inspection results or house rules, add them in your own words.
- The temperatures in the headline are what the thermometer reads. Change them to your own before you publish.
- Who should ask a doctor first is said plainly on the page. Have that text checked for your area and your insurance.
- The form never asks about health. It asks how many people are coming.
- Every price is for the suite, paid on arrival. The page never suggests paying online.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Every session is one bar, in the order of the dashboard, coloured hot and cold in turn. A bar's length is the session's length against the longest one, so nothing has to be set by hand. A line starting with “Good for:” in the description is shown in bold.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Put your own minutes for hot, cold and rest in the Website tab: the chart redraws itself.
- Replace the two first-screen photographs as a pair, taken the same way up. Keep the stove in the upper right and the lower left of the water dark.
- Have the paragraph about asking a doctor checked for your area and your insurance.
- The picture shown after a booking is the ladle photograph, named in `src/styles/site.css` under “Booked: the stove is lit”.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
