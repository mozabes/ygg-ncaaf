import { teamByName } from './teams';

/**
 * ESPN College Football's YouTube channel. ESPN airs most games and posts their highlights here;
 * games on other networks (FOX, CBS, NBC) get none.
 */
export const CHANNEL_ID = 'UCzRWWsFjqHk1an4OnVPsl9g';

export interface HighlightMatch {
  teams: [string, string];
  kind: 'full' | 'extended';
}

/**
 * The game a video names, or null for anything that isn't game highlights. ESPN's titles read
 * "Ohio State Buckeyes vs. Michigan Wolverines | Full Game Highlights | ESPN College Football",
 * or "at" instead of "vs.", sometimes with a rank ("No. 1 Georgia vs. Alabama"). No date: the game
 * is the pair's game the day of upload or the day before.
 * NOT YET SEEN in the channel's feed (only shorts so far): check against real uploads in August.
 */
export function matchHighlight(title: string): HighlightMatch | null {
  const parts = title.split('|').map((p) => p.trim());
  const kindPart = parts.find((p) => /game highlights|highlights$/i.test(p));
  if (!kindPart && !/highlights/i.test(parts[0] ?? '')) return null;
  const head = (parts[0] ?? '').replace(/\bhighlights\b.*$/i, '').trim();
  const m = /^(.+?)\s+(?:vs\.?|v\.?|at|@)\s+(.+)$/i.exec(head);
  if (!m) return null;
  const clean = (s: string) => s.replace(/^(?:No\.\s*|#)\d+\s+/i, '').trim();
  const a = teamByName(clean(m[1]!));
  const b = teamByName(clean(m[2]!));
  if (!a || !b || a === b) return null;
  return { teams: [a, b], kind: /extended/i.test(title) ? 'extended' : 'full' };
}
