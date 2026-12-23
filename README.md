# CarePath — Healthcare Navigation Website

CarePath is a student-led project in Houston and Katy, Texas. We help families **follow through** on healthcare referrals,
working through community organizations with adult supervision. This website supports that work: it gives families
plain-language guides and call scripts, and gives partner organizations a clear picture of what we do.

> This is nonmedical information only. No diagnosis, medical advice, eligibility decisions, legal or immigration advice.

## Tech stack

| Tool | What it does |
| --- | --- |
| [Vite](https://vite.dev) | Dev server and build tool |
| [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org) | Pages and components, with type checking |
| [Tailwind CSS](https://tailwindcss.com) | Styling with utility classes |
| [shadcn/ui](https://ui.shadcn.com) | Accessible UI components (copied into `src/components/ui`, built on Radix) |
| [Framer Motion](https://motion.dev) | The route-map animation and responses to clicks (turned off for people who choose reduced motion) |
| [React Router](https://reactrouter.com) | Pages (`/#/guides`, `/#/directory`, …) |
| [Lucide](https://lucide.dev) | Icons |

No backend, database, cookies, analytics, or third-party requests. Fonts are self-hosted.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open the address it prints (usually http://localhost:5173). Changes show up as soon as you save.

Other commands:

```bash
npm run build     # type-check and build the site into dist/
npm run preview   # serve the built site locally
npm run lint      # check for common mistakes
```

## Where things are

```
src/
  config/site.ts          ← contact email, emergency text, region. START HERE.
  data/                   ← all the words on the site live here
    journeys.ts           ← step-by-step guides (referral, bills, interpreter, …)
    topics.ts             ← Quick Guide topics and questions
    glossary.ts           ← plain-language definitions
    resources.json        ← resource directory listings
    content.ts            ← status board, follow-up protocol, volunteer roles and limits
    barriers.ts           ← barrier categories (and research percentages, once sourced)
    types.ts              ← the "shape" of each kind of content
  pages/                  ← one file per page
  components/             ← reusable pieces (QuickGuide, ContactForm, …)
    ui/                   ← shadcn/ui components (Button, Card, Tabs, Dialog, …)
    layout/               ← floating header, search (Ctrl/⌘ + K), footer, emergency bar
    home/                 ← home page pieces (RouteMap, FollowUpTimetable)
  data/routes.ts          ← each guide's route colour and icon
  index.css               ← colors, fonts, print styles
```

### Common edits

- **Change wording:** edit the files in `src/data/`. You rarely need to touch the pages.
- **Add a guide:** add an object to `journeys` in `src/data/journeys.ts`. TypeScript will tell you if a field is missing.
  It shows up automatically on the home page and on `/guides`.
- **Add a directory listing:** add an entry to `src/data/resources.json` (see "Verifying resources" below).
- **Set the contact email:** set `contactEmail` in `src/config/site.ts`. Forms switch from "demo" to opening the
  visitor's own email app. Only do this once someone has agreed to check that inbox.

### Design rules

The site is set like a printed handbook for families: paper, ink, numbered chapters, ruled lines.
It should look like something a person designed and printed, not a website template.

- **Two typefaces:** Source Serif 4 for headings and numbers; Atkinson Hyperlegible Next (made by the
  Braille Institute for low-vision readers) for everything people read.
- **Colours:** paper `#F7F3EA`, ink `#1D1B18`, one accent, rubric red `#8C2A1B` (headings numbers, links,
  warnings), darker paper `#ECE4D3` for set-apart sections. Highlighter `#F0D77A` is a fill only.
  No gradients, glows, blur or shadows. Every guide uses the same accent (`src/data/routes.ts`).
- **Shapes:** square corners, hairline and double rules instead of boxes. No pill shapes, no card grids.
  Circles only for route stops and status markers.
- **Layout:** pages open with a plain title block (where you are, serif title, intro, rule). The home page
  is a title page with a table of contents, then numbered chapters. Lists of things (offers, roles,
  values) are numbered rows, not icon cards.
- **Motion:** one animated moment (the route line on the home page). Everything else moves only when the
  visitor does something.
- **Words:** sentence case, no ALL-CAPS labels, no arrows or "·" in text, no made-up statistics, no
  "Get in touch" style filler. Links and buttons say exactly what happens.

### Accessibility rules (please keep these)

- Body text is 17px; nothing smaller than 14px.
- All text meets WCAG AA contrast (4.5:1). Use `text-muted-foreground` for grey text on light backgrounds,
  and `text-brand-mint` **only** on the dark navy background.
- Decorative icons get `aria-hidden="true"`.
- The emergency bar (`EmergencyBar.tsx`) appears on every page. Do not remove it.

## Content rules

- Plain language, about a 5th–6th grade reading level. Short sentences.
- Say "usually" for timing; offices differ.
- Houston/Harris County/Fort Bend facts go in a guide's `localNotes` with `verified: false` until confirmed with the
  organization. Unverified notes are shown with a warning.
- Have a qualified adult advisor review guide changes before publishing.
- Do not publish translations until a qualified translator has reviewed them.
- Do not publish research percentages (`barriers.ts`) without naming the source.

## Verifying resources

The directory currently shows **sample** entries only. To publish a real listing:

1. Contact the organization directly and confirm service area, eligibility, cost, languages, and contact details.
2. In `resources.json`, set `"verification_status": "verified"`, `"last_verified": "YYYY-MM-DD"`, and `"verified_by"`.
3. Re-check every listing at least every 3 months. Change to `"needs-review"` if anything is uncertain.
4. Remove the sample entries once real ones exist.

## Privacy and safety boundaries

The site does not collect, store, or transmit personal information. Forms either do nothing (demo mode) or open the
visitor's own email app. Do not add real client intake to this website. Families are introduced through partner
organizations, and any tracking happens outside the website using pseudonymous IDs and task status only, after
adult oversight, consent, privacy, retention, and escalation procedures are approved.

## Deploying (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it whenever `main` changes.

**One-time setup:** in the GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose
**GitHub Actions**. (If Pages is set to "Deploy from a branch", it will serve the unbuilt source and the site will be blank.)

The site uses hash URLs (`/#/guides`) so it works on GitHub Pages without extra server setup.
