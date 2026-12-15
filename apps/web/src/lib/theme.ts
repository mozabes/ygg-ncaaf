import { createTheme } from '@mozabes/ygg-sports/web';

export { THEME_CHOICES, type ThemeChoice } from '@mozabes/ygg-sports/web';

/** Light (parchment and brick) unless the viewer picked otherwise. The bar colours match the page background. */
export const { storedTheme, isDark, applyTheme, initTheme, useTheme, useIsDark } = createTheme({
  key: 'ygg-ncaaf:theme',
  fallback: 'light',
  barColor: { dark: '#1a1310', light: '#f7f2e8' },
});
