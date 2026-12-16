import './ui/styles.css';
import { start } from './app.js';
const app = start();
if (import.meta.env.DEV && app) {
  import('./ui/DebugPanel.ts').then(({ attachPanel }) => attachPanel(app));
}
