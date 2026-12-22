# ygg-ncaaf — Claude Code context

College football (FBS) by week, and an answer to **"where do I watch ___ Saturday?"** Follow teams
and they come first; say what you pay for and every game says how you can watch it. Rankings (the
Playoff committee, AP, coaches), conference standings, bowls and the Playoff, scores, box scores and
ESPN's YouTube highlights. Public, no accounts: prefs in `localStorage`. Will live at
`ygg-ncaaf.mikeobrien.io` (server 4005, web dev 5198; see `ygg-platform/ports.md`); not deployed.

## Commands

```bash
npm run dev            # server (:4005, syncs from ESPN) + web (:5198, LAN-reachable)
npm run sync           # the weeks around now, boxes, standings, highlights
npm run backfill [-- 2026]   # every week of a season, then boxes (slow, polite)
npm run highlights     # YouTube sync + coverage report (highlights:report = no API calls)
npm run typecheck && npx vitest run
npm run build && WEB_DIST=apps/web/dist npm start   # production: one process serves API + SPA
```

First run: `cp .env.example .env`, `npm install`, `npm run backfill`.

## How it works

- **Layout:** the app is a league on ygg-sports' shared app, scheduled by week. `packages/shared`
  (teams, broadcasters, watch resolver, days, weeks, types, highlight matcher);
  `apps/server/src/league.ts` (the ESPN feed and its hooks, the `/rankings` route);
  `apps/web/src/league.tsx` (the `UiLeague`) and `pages/Rankings.tsx`; `styles/theme.css`.
- **Teams:** the 138 FBS teams in `teams.ts`, generated from ESPN's FBS standings (group 80) with
  their 2026 conferences: regenerate when realignment moves teams. The school is the name ("Ohio
  State"); the mascot and ESPN's names are kept for matching video titles. FCS opponents are kept
  (`outsiders`) by ESPN's abbreviation, with a plain placeholder logo.
- **Weeks** (`weeks.ts`): regular season 1–15, then one postseason week, "Bowls and the Playoff"
  (ESPN's `seasontype=3&week=1`: every bowl and every Playoff game). URLs `/week/14`, `/week/bowls`.
  The scoreboard asks for `groups=80&limit=300`: a Saturday has 60+ FBS games.
- **Season:** August to January; January games belong to the year before (`seasonFor`).
- **Rankings:** each game carries both teams' rank at kickoff (ESPN's curated rank: the Playoff
  committee's once it's out, else AP), shown as "#5". The Rankings page reads ESPN's polls live
  (cached ten minutes): Playoff, AP, coaches.
- **Where to watch** (`broadcasters.ts`, HAND-MAINTAINED; `resolveListedWatch` from ygg-sports): no
  markets, no blackouts: a game is wherever it's listed. Names seen in ESPN's 2026 listings are
  all covered (a test checks them).
- **Standings:** one table per conference, ordered by conference record then overall (the Sun Belt's
  divisions are one table).
- **Highlights:** ESPN College Football's channel. The matcher reads "Ohio State Buckeyes vs. Michigan
  Wolverines | Full Game Highlights" and "No. 1 Georgia at Alabama"; that format is a guess, not yet
  seen in the channel's feed (only shorts in December): check it against real uploads in August.
- **The Playoff** (`/playoff`): the shared twelve-team bracket from games whose note says
  "College Football Playoff"; seeds are the committee ranking at kickoff (`seedFromGame`).
- **Look:** Saturday in the fall: parchment, brick-brown ink, burnt-orange accent; light by default, dark is
  a night game. The game program: Graduate's varsity block letters, Source Sans and Code, nearly square corners, a letter-jacket double stripe. The card
  layout is shared from ygg-sports (`ui/content.css`); `styles/theme.css` holds this league's fonts, corners, rules and colours.
- Logos: `apps/web/public/logos/<ABBR>.webp` + `-dark.webp`, 192px, from ESPN's NCAA logo CDN.

## Rules

As every sports app (see ygg-nba's CLAUDE.md): the shared app lives in `../ygg-sports`, and only
what is college football's lives here; ygg-ui for everything; ESPN's public JSON only, polite; a
first visit with no settings shows real content; generous spacing, buttons never joined; no
player pages. The About page is shared copy in ygg-sports; only `about.sources` (in `league.tsx`) is this app's.
