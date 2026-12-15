import { SportsApp } from '@mozabes/ygg-sports/ui';
import { Masthead } from './components/Masthead';
import { league } from './league';
import { Rankings } from './pages/Rankings';

export function App() {
  return <SportsApp league={league} masthead={<Masthead />} routes={[{ path: '/rankings', element: <Rankings /> }]} />;
}
