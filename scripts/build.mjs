import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { languages, defaultLanguage } from '../src/config.mjs';
import { renderPage } from '../src/render.mjs';
import { fileURLToPath } from 'node:url';
import { checkOutput } from './output.mjs';

const output = new URL('../dist/', import.meta.url);
const assets = ['style.css', 'site.js'];
const images = ['oren.webp', 'agentic-football.webp', 'kbtu.webp', 'site.webp'];
const files = ['index.html', ...assets.map(file => 'assets/' + file), ...images.map(file => 'assets/' + file),
  ...Object.keys(languages).map(locale => locale + '/index.html')];
const rendered = new Map();
for (const locale of Object.keys(languages)) {
  const copy = JSON.parse(await readFile(new URL('../src/content/' + locale + '.json', import.meta.url), 'utf8'));
  rendered.set(locale, renderPage(locale, copy));
}
if (!rendered.has(defaultLanguage)) throw new Error('Invalid default language');
await checkOutput(fileURLToPath(output), files);
await mkdir(new URL('assets/', output), { recursive: true });
for (const file of assets) {
  await copyFile(new URL('../src/' + file, import.meta.url), new URL('assets/' + file, output));
}
for (const file of images) await copyFile(new URL('../src/images/' + file, import.meta.url), new URL('assets/' + file, output));
for (const [locale, html] of rendered) {
  const dir = new URL(locale + '/', output);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('index.html', dir), html);
  if (locale === defaultLanguage) await writeFile(new URL('index.html', output), html);
}
await checkOutput(fileURLToPath(output), files, { complete: true });
console.log('Built /, /en/, /kk/, and /ru/ into dist/.');
