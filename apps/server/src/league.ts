/**
 * ygg-ncaaf's server: everything that is college football's. The database, week-by-week sync,
 * scheduler, API and serving come from @mozabes/ygg-sports/server; this says which ESPN feed (the
 * FBS only), the weeks, each team's ranking, how a standings row reads, how highlight titles name
 * games, and the rankings endpoint.
 */
import { createSportsServer, num, shortCache, type Json, type ServerLeague } from '@mozabes/ygg-sports/server';
import { CHANNEL_ID, matchHighlight, seasonFor, team, teamByEspnId, TEAMS, weeks, type Game, type Poll, type Standing } from '@ygg-ncaaf/shared';

/** ESPN's curated rank: the CFP's once it's out, else the AP poll's. 99 means unranked. */
const rank = (c: Json): number | null => {
  const r = num(c?.curatedRank?.current);
  return r !== null && r >= 1 && r <= 25 ? r : null;
};

/** "11-2" → [11, 2]. */
const wl = (s: string): [number, number] => {
  const [w, l] = s.split('-').map(Number);
  return [w ?? 0, l ?? 0];
};

const league: ServerLeague<Game, Standing> = {
  id: 'ygg-ncaaf',
  port: 4005,
  schedule: 'week',
  weeks,
  teamCount: TEAMS.length,
  seasonFor,
  teamStats: true,
  espn: {
    sport: 'football/college-football',
    // FBS teams' games against FCS opponents count; the opponent is ESPN's abbreviation.
    outsiders: true,
    abbrFor: (id) => teamByEspnId(id)?.abbr,
    // The FBS only (group 80), and all of it: a Saturday has 60+ games.
    scoreboardQuery: 'groups=80&limit=300',
    gameExtra: (_ev, _comp, h, a) => ({ homeRank: rank(h), awayRank: rank(a) }),
    standingsQuery: 'group=80',
    standingsRow: (abbr, s) => {
      const [wins, losses] = wl(s.shown('overall'));
      return {
        team: abbr,
        conf: team(abbr)!.conf,
        seed: s.value('playoffSeed'),
        wins,
        losses,
        confRecord: s.shown('vs. Conf.'),
        pointsFor: s.value('pointsFor'),
        pointsAgainst: s.value('pointsAgainst'),
        streak: s.shown('streak'),
        home: s.shown('Home'),
        road: s.shown('Away'),
      };
    },
  },
  highlights: {
    channelId: CHANNEL_ID,
    match(title) {
      const m = matchHighlight(title);
      return m && { teams: m.teams, kind: m.kind };
    },
  },
  routes(api, { espn }) {
    // The polls, read live (they change once a week): the CFP rankings in season, then AP and coaches.
    const polls = shortCache(
      async (): Promise<Poll[]> => {
        const data = await espn.get('/site/v2/sports/football/college-football/rankings');
        return ((data.rankings ?? []) as Json[])
          .filter((p) => ['cfp', 'ap', 'usa'].includes(String(p.type)))
          .map((p) => ({
            id: String(p.type),
            name: String(p.name ?? p.shortName ?? ''),
            week: String(p.occurrence?.displayValue ?? '').trim() || String(p.headline ?? '').replace(/^.*-\s*/, ''),
            rows: ((p.ranks ?? []) as Json[]).map((r) => ({
              rank: num(r.current) ?? 0,
              previous: num(r.previous) ?? 0,
              team: teamByEspnId(String(r.team?.id))?.abbr ?? String(r.team?.abbreviation ?? ''),
              record: String(r.recordSummary ?? ''),
              points: num(r.points) ?? 0,
              firstPlace: num(r.firstPlaceVotes) ?? 0,
            })),
          }));
      },
      [],
      10 * 60_000,
    );
    api.get('/rankings', async (c) => c.json(await polls('all')));
  },
};

export const server = createSportsServer(league, import.meta.url);
