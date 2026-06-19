# My Worldview — Phase 2.3: Ported from Scratch's Real Source

This pass is different from the earlier "aesthetic inspired by" attempts —
the actual erictli/scratch repo (MIT licensed) was cloned and its real
App.css, CommandPalette.tsx, and Sidebar.tsx were read directly, so the
values below are verbatim or near-verbatim from their source, not
approximated from screenshots.

Scratch itself can't be deployed as-is here — it's a Tauri native desktop
app (confirmed in its own README: macOS/Windows/Linux only, no iOS path),
which conflicts with the cross-device requirement this project started
with. So this is a deliberate choice: keep the Next.js web app, port the
parts of Scratch's design that are genuinely platform-agnostic.

## What's new in this update

- **Real design tokens, not approximated ones.** Replaced the custom
  warm-grey hex scale with Scratch's actual approach: borders and hover
  backgrounds are translucent black/white overlays (`rgba(28,25,23,0.08)`
  light / `rgba(250,249,249,0.07)` dark) over a literal Tailwind
  stone-900/stone-50 base, not fixed hex greys. This is what actually
  produces a softer, lower-contrast feel — confirmed with a rendered
  before/after, not assumed.
- **Distinct nav background.** The sidebar/mobile tab bar/chat panel now
  use their own background token, separate from card surfaces — matching
  Scratch's `bg-secondary` vs `bg` distinction. Previously both used the
  same token.
- **Sidebar widened** from 212px to 256px, matching Scratch's actual `w-64`.
- **Command palette rebuilt to match the real component**: truly centered
  (not pinned near the top), `rounded-xl`, `shadow-2xl`, `max-w-2xl`, and
  the actual `slide-down` keyframe/easing from their source wired in. Kept
  one addition of our own — the helper-text row explaining the Claude
  hand-off, since Scratch has no equivalent concept to explain.
- **Notes list rows restructured** to match their actual pattern: inset
  rounded rows (`rounded-sm`) with hover/selected backgrounds only, no left
  accent bar — that accent bar was our own invention, not in their design.
- **Text selection highlight** — a soft yellow (`rgba(250,204,21,0.4)`),
  ported directly from their source. The only color accent anywhere in the
  app, and only visible during the transient act of selecting text — does
  not conflict with "no color in the UI."
- **Considered and explicitly declined**: a serif letter in note-row avatar
  tiles (their actual approach) — shown as a rendered comparison, user
  chose to stay fully sans-serif including that detail.

# My Worldview — Phase 2.2: Typography Weight, Warmth Pass

## What's new in this update

- **Title weight, not a new typeface.** Tested both a serif pairing and
  several sans-serif alternatives (Geist, Space Grotesk) against the
  current Inter — the answer was neither: titles and the home headline now
  render at semibold (600) instead of medium (500), keeping Inter
  throughout. List rows stay at medium deliberately, so the hierarchy is
  headline/title moments are bold, scannable lists stay calm.
- **Rounded corners on content surfaces** (cards, panels, buttons, inputs,
  the command palette) — small radius, not a redesign. Structural chrome
  anchored to the screen edge (the nav rail, mobile tab bar, page header's
  bottom border) stays sharp on purpose; rounding something pinned to the
  viewport edge looks broken, not soft.
- **Command palette now has a real shadow** instead of a hard border,
  closer to the floating-modal feel in the Scratch reference screenshot.
- **New hand-drawn empty-state illustration** — an open notebook with a
  pen, original artwork (not a copy of any reference), used on the Notes
  detail pane and the home page's empty recent-notes card. Small, faint,
  greyscale — meant to add warmth without becoming a mascot.

# My Worldview — Phase 2.1: Mobile, Home Hub, Command Palette

> **This is source code, not a website you can open directly.** There's no
> `index.html` because this is a Next.js application — it has to be built
> and run by Node.js (locally) or a host like Vercel (for a real URL) before
> it produces any web page. See "Running it" below. Dragging this zip into
> a static-site uploader won't show anything; that's expected, not a bug.

Building on the Phase 1 shell. Phase 2 added the highest-priority feature
(Notes, organized by your domains) plus a working Projects tracker wired to
your real Notion database, a Calendar embed, and a Tools/Publications page.

## What's new in this update

- **Renamed** the app from "Hub" to "My Worldview" throughout (nav label,
  page title, PWA manifest).
- **Real mobile/tablet responsiveness.** The desktop sidebar now hides
  below `sm` (640px) and is replaced by a fixed bottom tab bar — the first
  4 nav items plus "Claude" and a "More" overflow sheet for the rest. Notes
  switches from side-by-side list+detail to a single full-width pane with
  back navigation, the way Apple Notes or Mail behaves on a phone. This
  didn't exist before; the earlier build had no responsive breakpoints at
  all, so nothing in DevTools' device toolbar could have shown a
  difference — it does now.
- **New home page** at `/` — a quick-capture composer that starts small and
  expands past ~50 words, a mini task creator with priority tags, a launch
  grid linking to the other sections, domain shortcuts, and a recent-notes
  feed. `/notes` still exists as its own dedicated full view.
- **Command palette** (`⌘K` / `Ctrl+K`, or the Search button in the
  sidebar) — a centered overlay modeled on the Scratch app's prompt style,
  hands off to the Ask Claude panel on submit.
- **Voice waveform** — animated bars shown while voice capture is active,
  used in both the home page composer and the full note composer.
- **Favicon** — a greyscale globe (see below), replacing the default
  Next.js icon.
- **Icon library note:** Flaticon requires per-icon manual downloads and
  attribution for free use, which doesn't fit a license-free codebase —
  stuck with Lucide (MIT, already in the project) for everything, including
  the new launch grid and search icons.

## Favicon

A small greyscale globe — latitude/longitude lines plus two simple
landmasses, rendered in your ink/paper tokens so it switches with light and
dark mode automatically. Lives as `icon.svg` / `icon-dark.svg` in `public/`,
with a rasterized `favicon.ico` and Apple/Android touch icons for broader
compatibility. Browsers cache favicons aggressively — if you don't see the
new one after deploying, hard-refresh or open in a private window.

## What's new in this phase

### Notes (`/notes`) — top priority
- Organized by your four domains: Ministry, Doctoral Studies, Professional,
  Tech/Vibe (+ General catch-all) — mirrors your existing Notion "Domains of
  Impact" structure exactly, so there's nothing new to learn.
- Tags on every note (type `#tag` or hit enter in the tag field).
- Voice capture using the browser's built-in speech recognition (Chrome,
  Safari, Edge support this natively — no extra service or cost). Tap the
  mic, talk, tap again to stop; the transcript drops into the note body.
- **Storage today:** local-first via `localStorage` — works instantly,
  offline, on any one device. **It does not yet sync across devices.** That
  needs the Supabase backend (next phase): same function signatures in
  `src/lib/store/notes-store.ts`, swapped for real API calls, plus a merge
  strategy for edits made offline on two devices before they reconnect.
  Flagging this clearly now so it's not a surprise later — this is the
  single most important piece of unfinished plumbing.

### Journal (`/journal`)
A filtered view of notes tagged `journal` — exactly as you described, no
separate data model.

### Projects (`/projects`)
Two halves:
1. **Linked projects** — a small registry (`src/lib/projects-config.ts`)
   seeded with what's already in your Notion workspace (Portfolio, Impact
   Narratives, Vantage Labs, etc.). Each card deep-links to that project's
   Notion page for editing, plus its GitHub repo and live URL where known.
   Add more by editing that file or asking Claude to find the link.
2. **Domain Projects Tracker** — reads and writes your real, existing
   Notion database (the one at the link you originally shared) live. "Log
   update" opens a short form — name, domain, status, focus area, notes —
   and saves it straight to Notion. No separate database to keep in sync;
   Notion stays the single source of truth, the hub is just a faster way
   to look at and add to it.

   **Setup required** (one-time, ~5 minutes):
   1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations),
      create a new internal integration, copy its token (starts with `secret_`).
   2. Open the "Domain Projects Tracker" database in Notion → `•••` menu →
      Connections → add your new integration.
   3. In Vercel project settings → Environment Variables, add:
      - `NOTION_TOKEN` = the token from step 1
      - `NOTION_PROJECTS_DB_ID` = the data source ID (the part after
        `collection://` in the database's URL — ask Claude to look this up
        if you're not sure)
   4. Redeploy. The tracker section will go from an error message to live
      data automatically.

### Calendar (`/calendar`)
An iframe embed of your Google Calendar, plus a one-click link to open
Google Calendar directly — no calendar UI was rebuilt, exactly as you asked.
Tap the gear icon once to paste your calendar ID (found in Google Calendar
→ Settings → Integrate calendar). Falls back to a plain link if you'd
rather not embed it.

### Tools (`/tools`)
Icon grid: Notion, Claude, Supabase, Vercel, Resend, Consensus, and **iA
Writer**. A note on iA Writer specifically, since it's different from the
others — see below.

### Publications
A small section under Tools. Empty for now — tell Claude what to add
(title, link, type) and it'll populate `src/lib/publications-config.ts`.
Lower priority than Notes per your direction; can pull from your portfolio
site's Notion CMS automatically later if that's useful.

## iA Writer — what's actually possible

iA Writer is a local Mac/iOS/Windows app with no public web API, so it
can't be linked the way Notion or Vercel can. What it does have is a custom
URL scheme (`iawriter://`) that can launch the app, and — with more setup —
open or even create a *specific* document.

**Right now:** the Tools icon just launches the app (`iawriter://`). This
works immediately, no setup.

**If you want a direct link to a specific document:** iA Writer requires an
auth token generated per-device, found in iA Writer → Preferences → General
→ URL Commands (Mac) or Library → Settings → URL Commands (iOS). It's
synced across your devices via iCloud once set. If you generate that token
and share it, we can build a real deep link straight to, say, your
dissertation draft. Didn't want to build that speculatively since it's
extra setup on your end for a feature you may not need yet.

## Environment variables

Create a `.env.local` file (not committed to git) for local development:

```
NOTION_TOKEN=secret_xxxxxxxxxxxx
NOTION_PROJECTS_DB_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

Add the same two variables in Vercel project settings for production.

## Running it

**To preview locally** (on your own computer, in a terminal):

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in a browser — that's the only way to
actually see this project run.

**To get a real, shareable URL you can use on your phone** — this is
almost certainly what you want day to day:

```bash
git init
git add .
git commit -m "Hub"
git remote add origin <a-new-empty-github-repo-url>
git push -u origin main
```

Then go to vercel.com → Add New → Project → Import that GitHub repo. Vercel
runs the install and build for you and gives you a live URL, same as your
other projects. No zip uploads anywhere in this flow.

## A note on fonts in sandboxed environments

`next/font/google` fetches font files at build time, requiring network
access to `fonts.googleapis.com`. Works fine on Vercel. In a network-
restricted sandbox you'll see a fetch error — swap the three Google Font
imports in `src/app/layout.tsx` for system font stacks to verify the build,
then restore before deploying.

## Troubleshooting

**404 right after a deploy, even though the build log looks clean** — this
happened once already. A stale or corrupted Vercel build cache from an
earlier deployment can cause this even when the latest build succeeds.
Fix: redeploy with "Use existing Build Cache" turned off (toggle in
Vercel's redeploy dialog).

**Projects page shows a connection error** — confirm both `NOTION_TOKEN`
and `NOTION_PROJECTS_DB_ID` are set in Vercel (Settings → Environment
Variables) *and* that you've redeployed since adding them — env vars only
apply to deployments created after they're set. To check directly: open
`https://your-domain.vercel.app/api/projects` in a browser tab. A
`{"rows": [...]}` response means it's working; an `{"error": ...}` response
tells you exactly what's wrong (missing env vars, wrong data source ID, or
the integration not being shared with the database in Notion).

## What's next (Phase 3+)

- Supabase backend: real auth, real cross-device sync for notes (with
  offline merge), nav preferences synced instead of localStorage-only
- Tasks: priority levels, checkboxes, Haiku-based organizing
- Git sync: notes mirrored to a private GitHub repo on save
- Google Calendar push notifications (new events) and Notion/Supabase
  update notifications
- Theology feed (peer-reviewed sources)
