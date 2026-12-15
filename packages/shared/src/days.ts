export { addDays, easternDay, isDay } from '@mozabes/ygg-sports';

/** A season starts in late August and ends with the title game in January: January belongs to last year's. */
export function seasonFor(day: string): number {
  const year = Number(day.slice(0, 4));
  return Number(day.slice(5, 7)) < 7 ? year - 1 : year;
}
export const seasonLabel = (season: number): string => `${season} season`;
