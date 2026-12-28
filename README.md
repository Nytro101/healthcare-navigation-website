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
  config/site.ts          ← contact email, emergency text, region, chat helper settings. START HERE.
  i18n/                   ← languages
    lang.tsx              ← English/Spanish switch (remembers the choice; ?lang=es also works)
    ui.ts                 ← header, footer, menu and button words in both languages
  data/                   ← all the words on the site live here
    index.ts              ← useContent(): gives pages the content in the current language
    journeys.ts           ← step-by-step guides (referral, bills, interpreter, …)
    topics.ts             ← Quick Guide topics and questions
    glossary.ts           ← plain-language definitions
    resources.json        ← resource directory listings
    content.ts            ← status board, follow-up plan, volunteer roles and limits
    es/                   ← Spanish versions of the files above (DRAFT, see "Translation")
    types.ts              ← the "shape" of each kind of content
  assistant/              ← the "Ask CarePath" chat helper (see "Chat helper" below)
  pages/                  ← one file per page; short page words sit at the top of each file in both languages
  components/
    illustrations.tsx     ← all drawings (family scene, spot pictures), hand-made SVG
    assistant/            ← the chat panel and its launcher button
    ui/                   ← shadcn/ui components (Button, Card, Tabs, Dialog, …)
    layout/               ← header, language button, search (Ctrl/⌘ + K), footer, emergency bar
  index.css               ← colours, fonts, paper-card style, print styles
```

### Common edits

- **Change wording:** edit the files in `src/data/` (and `src/data/es/` for Spanish). Short page words are in a
  `copy` object at the top of each page, with an `en` and an `es` version. TypeScript fails the build if the
  Spanish version is missing a line the English one has.
- **Add a guide:** add an object to `journeys` in `src/data/journeys.ts` and the same slug to
  `src/data/es/journeys.ts`. Give it a picture in `guideSpots` in `illustrations.tsx`.
- **Add a directory listing:** add an entry to `src/data/resources.json` (see "Verifying resources" below), and
  its Spanish wording to `resourceText` in `src/data/es/resources.ts`.
- **Set the contact email:** set `contactEmail` in `src/config/site.ts`. Forms switch from "demo" to opening the
  visitor's own email app. Only do this once someone has agreed to check that inbox.

### Design rules

CarePath's look is "wayfinding": a calm, clear path from referral to visit. Less text, more pictures.

- **Type:** Bricolage Grotesque (bold) for headings and card titles; Figtree for everything people read.
- **Colours:** mist `#F2F6F4`, white cards, deep teal ink `#12343B`, marigold `#F2B134`, teal `#2E8B84`,
  coral `#EF7D5A`. Use the `-soft` tints for panels and the `-text` shades for coloured text (they pass contrast).
  Marigold, teal and coral are fills only, with ink text on them. No gradients.
  (In the code the tokens keep older names: `terracotta` is marigold, `sage` is teal, `amber` is coral.)
- **Shapes:** white cards with a hairline edge and big rounded corners (`paper-card`); pictures sit on rounded
  squares. Section titles get a marigold highlighter stroke (`title-rule`). Big sections are separated by a dotted
  path with stops (`Lattice`), and steps are joined by the same dotted path.
- **Text budget:** one-line intros. A card has a picture, a title and at most one sentence. Longer detail goes in
  a fold (`<details>`) that opens by itself when printed.
- **Pictures:** draw new ones in `illustrations.tsx` using the same palette and 2.5px ink lines. No stock photos.
- **Stages:** page headers and big home sections sit in rounded full-width panels (`rounded-[44px]`) in ink, soft teal
  or marigold. Pictures sit on solid marigold, coral or teal.
- **Motion:** cards rise into view once (`Reveal`), headlines rise word by word (`RevealText`), the home map draws its
  route (`HeroMap`), and "How it works" changes its picture as you scroll (`StepsStory`). Cards lift and rock their
  picture on hover (`lift`, `wiggle`). Reduced-motion settings turn movement off; test with that setting on.
- **Finding things:** the Guides menu shows every guide with its picture (`GuidesMenu`), the home page starts with a
  search box (`openSearch()` opens it from anywhere), and the header hides while reading down and returns on scroll up.

### Accessibility rules (please keep these)

- Body text is 17px; nothing smaller than 14px.
- All text meets WCAG AA contrast (4.5:1). Use `text-muted-foreground` for grey text on light backgrounds,
  and `text-terracotta-text` / `text-sage-text` for coloured text.
- Decorative icons get `aria-hidden="true"`.
- The emergency bar (`EmergencyBar.tsx`) appears on every page. Do not remove it.

## Content rules

- Plain language, about a 5th–6th grade reading level. Short sentences.
- Say "usually" for timing; offices differ.
- Houston/Harris County/Fort Bend facts go in a guide's `localNotes` with `verified: false` until confirmed with the
  organization. Unverified notes are shown with a warning.
- Have a qualified adult advisor review guide changes before publishing.
- Do not publish research percentages (`barriers.ts`) without naming the source.

## Translation (Spanish)

The whole site is in English and Spanish. The language button is in the header, and the choice is
remembered on that device. A link with `?lang=es` opens the site in Spanish.

**The Spanish text is a draft.** It was written to match the English and has not yet been checked by a qualified
translator. The footer says so on every page. Before telling families the Spanish pages are ready:

1. A qualified translator reviews everything in `src/data/es/`, `src/i18n/ui.ts` and the `es` copy in each page.
2. A second qualified person checks the guides and call scripts.
3. Then remove the "draft" wording from `footer.translationText` in `src/i18n/ui.ts`.

## Chat helper ("Ask CarePath")

The floating "Ask CarePath" button opens a small chat panel. **Right now it is not an AI.** It searches the
site's own guides, words and topics on the visitor's device and links to the best match. Nothing leaves the browser.

It is built so a real AI can be plugged in later without touching the pages:

- `src/assistant/types.ts` defines an adapter: `reply({ messages, lang, page })` returns `{ text, links }`.
- `adapters/local.ts` is today's offline search. `adapters/http.ts` talks to your own server.
- `src/assistant/safety.ts` runs **before** any adapter, in the browser: emergency or crisis words get a fixed
  911/988 reply, and messages that look like birth dates, ID numbers, emails or phone numbers are blocked and
  never kept. Keep these checks even after adding an AI.
- `src/assistant/systemPrompt.ts` holds the rules a future AI must follow (nonmedical, plain language, link to
  guides, hand off emergencies). Use it on the server.

**To switch to an AI later:** build a small server endpoint (for example a serverless function) that accepts
`POST { messages, lang, page }`, calls your AI provider with the system prompt above, and returns
`{ "reply": "…", "links": [{ "label": "…", "to": "/guides/referral" }] }`. Then set in `src/config/site.ts`:

```ts
assistant: { enabled: true, mode: 'remote', endpoint: 'https://your-server.example/api/ask' }
```

**Never put an AI API key in this website's code.** Everything here is public. The key lives only on the server.
Have an adult advisor review the system prompt and test it before turning it on. Set `enabled: false` to hide
the helper completely.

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
As a safety net, the workflow waits for GitHub's built-in deploy and publishes after it, but the site can still be blank for
a short time on each push until this setting is changed.

The site uses hash URLs (`/#/guides`) so it works on GitHub Pages without extra server setup.
