import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const outputPath = join(projectRoot, 'dist', 'index.html');
const vite = await createServer({
  configFile: join(projectRoot, 'vite.config.ts'),
  root: projectRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const markup = renderToString(createElement(StrictMode, null, createElement(App)));
  const html = await readFile(outputPath, 'utf8');

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Expected an empty #root element in dist/index.html');
  }

  await writeFile(outputPath, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`), 'utf8');
} finally {
  await vite.close();
}
