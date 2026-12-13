# REBOOT platform — product prototype

A navigable, high-fidelity prototype of the REBOOT digital platform, built on the three books by
Koen Klokgieters (InnoPlot Academy, 2026):

- **Reboot — Who You Are, How You Work, What You Create** (the map)
- **Reboot — Learn How You Operate** (the workbook: the Learning Circle)
- **Reboot — Facilitator Guide** (the Coaching Rhythm, Anchor Encounters, Field Kit)

It covers the first deliverable of the product brief: public site, personal platform, facilitator
environment and CRM/administration, with the core interactions working rather than mocked.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

Live prototype: **https://nathanvaevin.github.io/reboot-platform/**

### Publishing to GitHub Pages

```bash
npm run build:pages   # static site in out/, served from /reboot-platform
```

Then push the contents of `out/` to the `gh-pages` branch. Pages serves that branch.

Requires Node 20+. Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript,
Tailwind CSS 4 and Motion.

## What is in the prototype

| Area | Route | What works |
| --- | --- | --- |
| Public site | `/` | Hero interaction (a verdict becomes a Learning Circle move), three pillars, interactive engine room, Learning Circle, audiences |
| | `/for/students`, `/for/young-professionals`, `/for/institutions`, `/for/facilitators` | Audience pages |
| | `/books`, `/about`, `/contact` | Contact form creates a contact and a lead in the demo CRM |
| Entry | `/start` | Choose an environment (there are no accounts yet) |
| Personal platform | `/my` | Dashboard: live Circle, next moves derived from the account, compass, engines, Daily Choice, timeline |
| | `/my/compass` | Origin Audit, Compass Draft (responsive compass), Three Cards, Compass Revisit with snapshots |
| | `/my/system` | Eight engines as one connected system, each engine's tool, reflections, linked Circles, development focus |
| | `/my/circles` | Learning Circle in Guided, Independent and Accelerated form, including the "reality gets the next move" gate and Keep / Change / Explore / Let go |
| | `/my/development` | Four outcomes as dated snapshots; Personal Growth as a then/now comparison |
| | `/my/tools` | The fifteen tools of The Complete Toolkit |
| | `/my/companion` | Design principles only — see "Not built" |
| Facilitator | `/facilitator` | Cohort participation, Anchor Encounters, where each Circle sits, shared items, own facilitation notes |
| | `/facilitator/craft` | Coaching Rhythm compass, reading the Learning Circle, Field Kit |
| Administration | `/admin` and below | Overview, contacts, organisations, pipeline board (drag and drop), programmes, activities, reporting with CSV export |

## What is real and what is not

- **No backend, no authentication, no network calls.** All data lives in this browser's
  `localStorage` (`src/lib/store.tsx`). Clearing site data resets everything.
- **The demo account is Sam**, the composite student from the books. Sam's entries are taken from
  the books' worked examples. "Start blank" on `/start` gives an empty account.
- **CRM, cohort and reporting figures are invented sample data** (`src/lib/sample/`). No
  organisation, person or number there is real.
- **`supabase/schema.sql` is a design draft.** It has not been run against a database.
- **Not built:** the AI Companion (no model is called anywhere), email/communication automation,
  payments and subscriptions, Dutch translations, custom pipelines, peer community.

## Where things live

```
src/lib/content/      The methodology, kept close to the books' wording
  framework.ts        Pillars, eight engines and their links, outcomes, compass, mindsets, 15 tools
  circle.ts           The three Learning Circle flows, prompt by prompt
  facilitator.ts      Coaching roles, reading the Circle, Anchor Encounters, Field Kit
  site.ts             Public-site copy
src/lib/store.tsx     Prototype data layer (browser storage) and Sam's demo account
src/lib/sample/       Invented CRM and cohort data
src/components/viz/   EngineSystem, CompassViz, CircleRing, Charts (all custom SVG)
src/app/              Routes: (site), start, my, facilitator, admin
supabase/schema.sql   Planned Postgres schema with row level security
```

To change methodology wording, edit `src/lib/content/` only. Screens read from it.

## Principles carried into the build

- **Students own what they share.** Each Learning Circle has its own setting: only that it exists,
  also the takeaway, or the whole Circle. The facilitator view is built from that setting and from
  participation metadata; it has no access path to private reflections. Change the setting on one
  of Sam's Circles and Sam's row in `/facilitator` changes with it.
- **No scores.** Development is recorded as dated reflections and the person's own read of
  direction since their last snapshot.
- **The CRM is separate** from personal development content, in the interface and in the schema.
- **Boundaries are kept.** "Sometimes, don't experiment" is reachable from every Circle, and the
  Sustainability Check carries the book's note about seeking proper support.

## Known gaps before this is a product

1. **Logo.** The ring-and-wordmark in `src/components/ui.tsx` is an approximation drawn from the
   book covers. Replace it with the real asset.
2. **Fonts.** Fraunces, Hanken Grotesk and Caveat are stand-ins chosen to echo the books
   (editorial serif, clean sans, handwritten notes). Confirm against the brand.
3. **Backend.** Swap `src/lib/store.tsx` for Supabase; the store's shape follows the schema.
   Website enquiries should be written by a server function, not from the browser.
4. **Internationalisation.** Copy is centralised in `src/lib/content/`, but there is no locale
   routing or Dutch copy yet.
5. **Tools 4–14** are workable as step-by-step prompts. Dedicated interactions (an hour-by-hour
   Energy Audit, a drag-to-sort Decision Sort) are phase 2.
6. **Tests.** There are none in the repository yet.
