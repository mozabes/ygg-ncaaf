import { resolveListedWatch, type WatchGame, type WatchPrefs as Prefs, type WatchResult as Result } from '@mozabes/ygg-sports';
import { classify, type ServiceId } from './broadcasters';

export type WatchPrefs = Prefs<ServiceId>;
export type WatchResult = Result<ServiceId>;

/** No markets, no blackouts: a game is wherever it's listed. */
export const resolveWatch = (game: WatchGame, prefs: WatchPrefs): WatchResult => resolveListedWatch(game, prefs, { classify });
