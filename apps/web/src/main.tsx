import '@fontsource/graduate/400';
import '@fontsource/source-sans-3/400';
import '@fontsource/source-sans-3/600';
import '@fontsource/source-code-pro/400';
import '@fontsource/source-code-pro/600';
import '@mozabes/ygg-ui/styles';
import '@mozabes/ygg-sports/ui/layout.css';
import '@mozabes/ygg-sports/ui/content.css';
import './styles/theme.css';
import './styles/app.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initTheme } from './lib/theme';

initTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
