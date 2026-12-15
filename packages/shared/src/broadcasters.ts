/**
 * HAND-MAINTAINED. Maps broadcaster names, as the schedule source spells them, to the services that
 * carry them. When a new name shows up as "unknown" on a game page, add a rule here, with a test.
 * Rules are tried in order; the first match wins.
 *
 * US rights, 2026: ESPN/ABC (and its conference networks, ESPN+ and the ESPN app), FOX/FS1/BTN,
 * CBS/CBSSN (Paramount+), NBC/USA (Peacock), the CW, TNT/truTV (HBO Max; CFP games) and conference
 * streams (MW+, team apps). No blackouts: a game is wherever it's listed. Check the list each August.
 */
export type ServiceId = 'tv' | 'antenna' | 'espn' | 'espn-plus' | 'paramount' | 'peacock' | 'fox-one' | 'hbo-max' | 'cw' | 'conference';

export interface Service {
  id: ServiceId;
  label: string;
  help: string;
}

export const SERVICES: readonly Service[] = [
  { id: 'tv', label: 'Cable or live TV', help: 'A TV provider: ESPN’s channels, FS1, BTN, CBS Sports Network, USA, TNT.' },
  { id: 'antenna', label: 'Antenna', help: 'Free over-the-air ABC, CBS, FOX, NBC and the CW.' },
  { id: 'espn', label: 'ESPN app', help: 'ESPN, ESPN2, ESPNU, ABC, SEC and ACC Network, with an ESPN subscription.' },
  { id: 'espn-plus', label: 'ESPN+', help: 'Hundreds of streamed games, SEC Network+ and ACC Network Extra.' },
  { id: 'paramount', label: 'Paramount+', help: 'CBS games.' },
  { id: 'peacock', label: 'Peacock', help: 'NBC and USA Network games, and Peacock exclusives.' },
  { id: 'fox-one', label: 'FOX One', help: 'FOX, FS1 and Big Ten Network.' },
  { id: 'hbo-max', label: 'HBO Max', help: 'TNT and truTV games, Playoff games included.' },
  { id: 'cw', label: 'The CW app', help: 'CW games, free.' },
  { id: 'conference', label: 'Conference streams', help: 'MW+ and schools’ own streams.' },
];

export const serviceLabel = (id: ServiceId): string => SERVICES.find((s) => s.id === id)?.label ?? id;

export interface BroadcasterRule {
  match: RegExp;
  /** Any one of these services gets you the broadcast. */
  services: ServiceId[];
}

export const BROADCASTER_RULES: readonly BroadcasterRule[] = [
  { match: /^ABC$/i, services: ['antenna', 'tv', 'espn'] },
  { match: /^ESPN\+$|^SECN\+$|^ACCNX$|^ACC Network Extra$|^SEC Network\+$/i, services: ['espn-plus', 'espn'] },
  { match: /^Disney\+$/i, services: ['espn-plus'] },
  { match: /^ESPN\s?2?$|^ESPNU$|^ESPNEWS$|^ESPN Unl|^SEC Network$|^SECN$|^ACC Network$|^ACCN$/i, services: ['tv', 'espn'] },
  { match: /^CBS$/i, services: ['antenna', 'tv', 'paramount'] },
  { match: /^CBSSN$|^CBS Sports Net/i, services: ['tv', 'paramount'] },
  { match: /^FOX$/i, services: ['antenna', 'tv', 'fox-one'] },
  { match: /^FS1$|^FS2$|^BTN$|^Big Ten Net/i, services: ['tv', 'fox-one'] },
  { match: /^NBC$/i, services: ['antenna', 'tv', 'peacock'] },
  { match: /^USA( Net(work)?)?$/i, services: ['tv', 'peacock'] },
  { match: /^Peacock$/i, services: ['peacock'] },
  { match: /^TNT$|^truTV$|^TBS$|^(HBO )?Max$/i, services: ['tv', 'hbo-max'] },
  { match: /^CW( Network)?$|^The CW/i, services: ['antenna', 'cw'] },
  { match: /\+$|^MW\b|Mountain West Net/i, services: ['conference'] },
];

export interface Classified {
  services: ServiceId[];
  known: boolean;
}

export function classify(name: string): Classified {
  const rule = BROADCASTER_RULES.find((r) => r.match.test(name.trim()));
  return rule ? { services: rule.services, known: true } : { services: [], known: false };
}
