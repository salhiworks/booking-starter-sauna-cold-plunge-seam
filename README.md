# Sauna & Cold Plunge Suite Booking Website: "Seam" Starter

A finished booking website for a private sauna and cold plunge suite that one party books at a time, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Ember & Fjord**, a fictional private sauna suite in Minneapolis (America/Chicago, USD, en-US).

A website cut in two by one line. Above it a wood stove heaped with glowing stones, below it black water and ice, and on the line a birch handle the visitor can take hold of. The headline is printed on both photographs in the other half's colour, so every letter changes temperature where the line crosses it. The rest of the page keeps that one hard edge: a session drawn to scale, three rooms in one long picture, and prices as bars that are as long as the session.

- **First screen**: two full-screen photographs and a seam to drag with a mouse, a finger or the arrow keys. It has weight: it coasts when it is thrown and springs back at the ends. On a phone only the handle drags, so the page always scrolls.
- **One session, to scale**: three rounds of hot, cold and rest drawn from the owner's own minutes, running across on a computer and down on a phone.
- **The suite**: the cedar room, the plunge and the window room, wall to wall in one long picture to scroll sideways.
- **Prices**: every session as a bar as long as the session itself, with its price and Book.
- **Before you come**: what is there, what to bring, and in plain words who should ask a doctor first.
- **Online booking**: One booking is the whole suite for one party of one to four people. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: sessions, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Ember red and glacier blue on snow and charcoal, always as flat fields that meet at a straight edge. Sofia Sans Extra Condensed at very large sizes, Sofia Sans for reading. Photographs lit only by fire or only by a winter window.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page makes no health claim for heat or cold water and claims no certificates, inspections, awards or years of trading. If your suite must display licences, inspection results or house rules, add them in your own words.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| First Fire | 60 min | 30 min | $90 |
| Quiet Morning | 60 min | 30 min | $75 |
| The Full Circuit | 90 min | 30 min | $125 |
| Late Circuit | 90 min | 30 min | $140 |
| Long Winter | 120 min | 30 min | $165 |

Hours: Tuesday 07:00–21:30 · Wednesday 07:00–21:30 · Thursday 07:00–21:30 · Friday 07:00–22:30 · Saturday 08:00–22:30 · Sunday 08:00–20:00. Times every 30 minutes, 3 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5418
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
