/**
 * ygg-ncaaf's web app: what the shared pages (@mozabes/ygg-sports/ui) need to know about college
 * football. Its own page (the rankings) lives in pages/.
 */
import type { UiLeague } from '@mozabes/ygg-sports/ui';
import {
  BOX_STATS, classify, CONFERENCES, gameTag, resolveWatch, seasonFor, seasonLabel, serviceLabel, SERVICES, TEAMS, weeks,
  type Game, type ServiceId, type Standing,
} from '@ygg-ncaaf/shared';
import { prefs } from './lib/prefs';
import * as theme from './lib/theme';

const KNOWN = new Set(TEAMS.map((t) => t.abbr));
const ordinal = (n: number) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;
/** Conference record as a fraction won, then overall: how a conference table reads. */
const pct = (r: string) => {
  const [w = 0, l = 0] = r.split('-').map(Number);
  return w + l === 0 ? 0 : w / (w + l);
};
const byConference = (a: Standing, b: Standing) =>
  pct(b.confRecord) - pct(a.confRecord) || pct(`${b.wins}-${b.losses}`) - pct(`${a.wins}-${a.losses}`) || a.seed - b.seed;
const inConf = (rows: Standing[], conf: string) => rows.filter((r) => r.conf === conf).sort(byConference);

export const league: UiLeague<Game, Standing, ServiceId> = {
  id: 'ygg-ncaaf',
  name: 'NCAAF',
  highlightsFrom: 'ESPN',
  schedule: 'week',
  weeks,
  teams: TEAMS,
  teamGroups: CONFERENCES.map((c) => ({ label: c, teams: TEAMS.filter((t) => t.conf === c) })),
  seasonFor,
  seasonLabel,
  // FCS opponents have no logo files: a plain mark stands in.
  logo: (abbr) => (KNOWN.has(abbr) ? { src: `/logos/${abbr}.webp`, darkSrc: `/logos/${abbr}-dark.webp` } : { src: '/logos/outside.svg' }),
  days: { today: 'Today', yesterday: 'Yesterday', tomorrow: 'Tomorrow' },
  neighbors: 'today',
  watch: {
    resolve: resolveWatch,
    services: SERVICES,
    markets: [],
    marketHelp: '',
    classify,
    serviceLabel,
    postedHint: 'Networks pick most games a week or two out, some only six days before.',
  },
  prefs,
  theme,
  game: {
    rank: (g, abbr) => {
      const r = abbr === g.home ? g.homeRank : abbr === g.away ? g.awayRank : null;
      return r ? `#${r}` : null;
    },
    tag: gameTag,
    periods: { min: 4, name: (i) => (i < 4 ? `Q${i + 1}` : i === 4 ? 'OT' : `${i - 3}OT`) },
    boxStats: BOX_STATS,
    playerColumns: (g) => g.labels.map((l): [string, string] => [l, l]),
    highlightLabel: (h) => `${h.kind === 'extended' ? 'Extended highlights' : 'Game highlights'} on YouTube`,
  },
  standings: {
    sections: (rows) => [{ tables: CONFERENCES.map((c) => ({ title: c, rows: inConf(rows, c) })).filter((t) => t.rows.length > 0) }],
    rank: 'place',
    teamLabel: 'name',
    columns: [
      { label: 'Conf', value: (s) => s.confRecord, strong: true },
      { label: 'W', value: (s) => s.wins },
      { label: 'L', value: (s) => s.losses },
      { label: 'PF', value: (s) => s.pointsFor },
      { label: 'PA', value: (s) => s.pointsAgainst },
      { label: 'Home', value: (s) => s.home },
      { label: 'Away', value: (s) => s.road },
      { label: 'Strk', value: (s) => s.streak },
    ],
    footnote: () => 'Ordered by conference record, then overall. Conferences with divisions (the Sun Belt) are one table here.',
    teamSummary: (abbr, s, rows) => {
      const t = TEAMS.find((x) => x.abbr === abbr);
      if (!t) return '';
      if (!s) return t.conf;
      const place = inConf(rows, t.conf).findIndex((r) => r.team === abbr) + 1;
      return `${s.wins}–${s.losses} · ${s.confRecord} ${t.conf === 'Independent' ? '' : `in the ${t.conf} · ${ordinal(place)}`}${s.streak ? ` · ${s.streak}` : ''}`.replace(/\s+·\s+·/g, ' ·');
    },
  },
  bracket: {
    title: 'The Playoff',
    path: '/playoff',
    spec: {
      sides: [''],
      rounds: [{ name: 'First Round', bestOf: 1 }, { name: 'Quarterfinals', bestOf: 1 }, { name: 'Semifinals', bestOf: 1 }, { name: 'National Championship', bestOf: 1 }],
      // ESPN's notes: "College Football Playoff First Round Game", "College Football Playoff Quarterfinal at the Rose Bowl …".
      place(g) {
        const n = g.note ?? '';
        if (!/College Football Playoff/i.test(n)) return null;
        const round = /first round/i.test(n) ? 0 : /quarterfinal/i.test(n) ? 1 : /semifinal/i.test(n) ? 2 : /championship/i.test(n) ? 3 : -1;
        return round < 0 ? null : { side: '', round };
      },
      // The committee's ranking at kickoff stands in for the seed (the same but for a low-ranked champion).
      seedFromGame: (g, t) => (t === g.home ? g.homeRank : t === g.away ? g.awayRank : null) ?? null,
    },
    note: 'Twelve teams; the top four have a bye. Seeds shown are the committee’s ranking, which differs only when a conference champion from outside the top twelve gets in.',
  },
  about: {
    why: 'The short version: I wanted one place that answers “when is the game, and where can I watch it?”',
    rant: 'The rant: a dozen networks, conference channels you get only on some providers, ESPN+ and SEC Network+ streams, Peacock exclusives, and kickoff times picked six days out.',
    does: 'Follow your teams, say what you pay for, and every game tells you how you can watch it.',
    sources:
      'Schedules, scores, standings, rankings and box scores come from ESPN’s public data; highlights are ESPN’s videos on YouTube. TV listings are whatever the schedule says, run through hand-written rules about who can see what. Nothing here is official.',
  },
};
