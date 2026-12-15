/** College football shapes on top of the shared ones (@mozabes/ygg-sports). */
import type { Game as SportsGame, GameDetail as SportsGameDetail, StandingsResponse as SportsStandings } from '@mozabes/ygg-sports';
import type { Conference } from './teams';

export type { Broadcast, BroadcastScope, GameState, Highlight, PlayerGroup, PlayerLine, TeamBox } from '@mozabes/ygg-sports';

/** A game, with each team's ranking at kickoff (the CFP's once it's out, else the AP poll's; null unranked). */
export interface Game extends SportsGame {
  week: number;
  homeRank: number | null;
  awayRank: number | null;
}
export type GameDetail = SportsGameDetail<Game>;
export type StandingsResponse = SportsStandings<Standing>;

export interface Standing {
  team: string;
  conf: Conference;
  /** Place in the conference, as ESPN orders it (tiebreakers included). */
  seed: number;
  wins: number;
  losses: number;
  /** In-conference record, "7-1". */
  confRecord: string;
  pointsFor: number;
  pointsAgainst: number;
  streak: string;
  home: string;
  road: string;
}

/** One poll, as the rankings page shows it. */
export interface Poll {
  id: string;
  name: string;
  /** "Week 15". */
  week: string;
  rows: { rank: number; previous: number; team: string; record: string; points: number; firstPlace: number }[];
}

/** Team stats compared on a game page, in order. */
export const BOX_STATS: readonly { key: string; label: string; lowerIsBetter?: boolean }[] = [
  { key: 'totalYards', label: 'Total yards' },
  { key: 'netPassingYards', label: 'Passing' },
  { key: 'completionAttempts', label: 'Comp/Att' },
  { key: 'rushingYards', label: 'Rushing' },
  { key: 'rushingAttempts', label: 'Rushes' },
  { key: 'yardsPerPlay', label: 'Yards per play' },
  { key: 'firstDowns', label: 'First downs' },
  { key: 'thirdDownEff', label: '3rd down' },
  { key: 'fourthDownEff', label: '4th down' },
  { key: 'turnovers', label: 'Turnovers', lowerIsBetter: true },
  { key: 'totalPenaltiesYards', label: 'Penalties', lowerIsBetter: true },
  { key: 'possessionTime', label: 'Possession' },
];

/** A bowl or playoff game's name for its tag: "Rose Bowl", "CFP Semifinal"; null for ordinary games. */
export function gameTag(g: { note: string | null }): string | null {
  const n = g.note?.trim();
  if (!n) return null;
  const cfp = /College Football Playoff (First Round|Quarterfinal|Semifinal|National Championship)/i.exec(n);
  if (cfp) return /National/i.test(cfp[1]!) ? 'CFP title game' : `CFP ${cfp[1]!.toLowerCase()}`;
  return n.replace(/\s+Presented by .*$|\s+pres\. by .*$/i, '');
}
