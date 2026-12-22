import { Masthead as SportsMasthead } from '@mozabes/ygg-sports/ui';
import * as theme from '../lib/theme';

/** One sticky bar (layout from ygg-sports): wordmark, sections, theme. */
export function Masthead() {
  return (
    <SportsMasthead
      league="NCAAF"
      theme={theme}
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
