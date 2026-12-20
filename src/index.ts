import './ui/styles.css';
import { start } from './app.js';
// Production CSP blocks inline scripts. The async tracker may load before or after this bundle.
const tracker = document.getElementById('plausible-tracker');
if (tracker) {
  const analytics = window as Window & { plausible?: { init(): void } };
  if (analytics.plausible) analytics.plausible.init();
  else tracker.addEventListener('load', () => analytics.plausible?.init(), { once: true });
}

const app = start();
if (app && 'wallpaperMenu' in window) {
  Object.assign(window, { setWallpaperPower: app.setWallpaperPower });
}
if (import.meta.env.DEV && app) {
  import('./ui/DebugPanel.ts').then(({ attachPanel }) => attachPanel(app));
}
