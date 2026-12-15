import { describe, expect, it } from 'vitest';
import { classify, gameTag, matchHighlight, parseWeekSlug, resolveWatch, seasonFor, teamByName, TEAMS, weekName } from './index';

describe('teams', () => {
  it('has the FBS', () => expect(TEAMS.length).toBeGreaterThanOrEqual(134));
  it('finds teams however they are written', () => {
    expect(teamByName('Ohio State Buckeyes')).toBe('OSU');
    expect(teamByName('Miami (OH)')).toBe('M-OH');
    expect(teamByName('Hawaii')).toBe('HAW');
  });
});

describe('season and weeks', () => {
  it('puts January in last year’s season', () => {
    expect(seasonFor('2027-01-19')).toBe(2026);
    expect(seasonFor('2026-08-29')).toBe(2026);
  });
  it('names the weeks', () => {
    expect(weekName({ seasonType: 2, week: 14 })).toBe('Week 14');
    expect(parseWeekSlug('bowls')).toEqual({ seasonType: 3, week: 1 });
  });
});

describe('gameTag', () => {
  it('names bowls and playoff rounds', () => {
    expect(gameTag({ note: 'College Football Playoff Semifinal at the Allstate Sugar Bowl' })).toBe('CFP semifinal');
    expect(gameTag({ note: 'College Football Playoff National Championship Presented by AT&T' })).toBe('CFP title game');
    expect(gameTag({ note: 'AutoZone Liberty Bowl' })).toBe('AutoZone Liberty Bowl');
    expect(gameTag({ note: null })).toBeNull();
  });
});

describe('matchHighlight', () => {
  it('reads game highlights', () => {
    expect(matchHighlight('Ohio State Buckeyes vs. Michigan Wolverines | Full Game Highlights | ESPN College Football')).toEqual({ teams: ['OSU', 'MICH'], kind: 'full' });
    expect(matchHighlight('No. 1 Georgia at Alabama | Game Highlights')).toEqual({ teams: ['UGA', 'ALA'], kind: 'full' });
  });
  it('skips the rest', () => {
    expect(matchHighlight('Jeremiah Smith wins the 2026 Heisman Trophy 🏆 [FULL SPEECH] | ESPN College Football')).toBeNull();
  });
});

describe('where to watch', () => {
  const game = (names: string[]) => ({ home: 'OSU', away: 'MICH', broadcasts: names.map((name) => ({ name, scope: 'national' as const })) });
  it('knows the networks ESPN lists', () => {
    for (const n of ['ESPN+', 'ESPN', 'CBSSN', 'Fox', 'ESPNU', 'BTN', 'ACC Network', 'SEC Network', 'ABC', 'ESPN2', 'FS1', 'CW', 'Disney+', 'NBC', 'USA Net', 'SECN+', 'CBS', 'MW+', 'TNT', 'ACCNX', 'Peacock', 'ESPNEWS', 'ESPN Unlmtd']) {
      expect(classify(n).known, n).toBe(true);
    }
  });
  it('finds a game on what you have', () => {
    expect(resolveWatch(game(['ABC']), { market: null, services: ['antenna'] }).status).toBe('watch');
    expect(resolveWatch(game(['BTN']), { market: null, services: ['peacock'] }).status).toBe('none');
  });
});
