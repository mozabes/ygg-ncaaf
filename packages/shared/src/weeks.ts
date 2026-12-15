/**
 * The schedule is weeks: ESPN's regular season (2) weeks 1–15 (conference championships and
 * Army–Navy at the end), then one postseason week (3, 1): every bowl and the College Football
 * Playoff, mid-December to the title game in January. The helpers come from @mozabes/ygg-sports.
 */
import { createWeeks, regularWeeks } from '@mozabes/ygg-sports';

export type { WeekRef } from '@mozabes/ygg-sports';

export const REGULAR_WEEKS = 15;

export const weeks = createWeeks([
  ...regularWeeks(REGULAR_WEEKS),
  { seasonType: 3, week: 1, name: 'Bowls and the Playoff', short: 'Bowls', slug: 'bowls' },
]);
export const { ALL_WEEKS, sameWeek, prevWeek, nextWeek, weekName, weekShort, weekSlug, parseWeekSlug } = weeks;
