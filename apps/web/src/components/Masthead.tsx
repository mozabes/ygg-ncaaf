import { formatLongDay, Masthead as SportsMasthead } from '@mozabes/ygg-sports/ui';
import { easternDay, seasonFor, seasonLabel } from '@ygg-ncaaf/shared';
import * as theme from '../lib/theme';

/* The masthead (layout from ygg-sports): title row, a heavy rule, then the section links. */
export function Masthead() {
  const today = easternDay();
  return (
    <SportsMasthead
      league="NCAAF"
      theme={theme}
      dateline={`${formatLongDay(today)} · ${seasonLabel(seasonFor(today))}`}
      links={[
        { href: '/', label: 'This week', end: true },
        { href: '/rankings', label: 'Rankings' },
        { href: '/playoff', label: 'Playoff' },
        { href: '/standings', label: 'Standings' },
        { href: '/settings', label: 'Settings' },
      ]}
    />
  );
}
