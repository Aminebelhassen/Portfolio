// Copy used by GitHub Pages for unknown paths.
import { copyFile } from 'node:fs/promises';
await copyFile('dist/portfolio/browser/index.html', 'dist/portfolio/browser/404.html');
