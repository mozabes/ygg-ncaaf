import { createPrefs } from '@mozabes/ygg-sports/web';
import type { ServiceId } from '@ygg-ncaaf/shared';

/** Followed teams and services. Kept in this browser only: no accounts. */
export const prefs = createPrefs<ServiceId>('ygg-ncaaf:prefs');
export const { usePrefs } = prefs;
