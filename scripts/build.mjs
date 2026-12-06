import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { assets, languages, defaultLanguage } from '../src/config.mjs';
import { renderPage } from '../src/render.mjs';
import { checkOutput } from './output.mjs';

const output = new URL('../dist/', import.meta.url);
const allowed = ['index.html', ...assets.map(({name}) => 'assets/' + name),
  ...Object.keys(languages).map(locale => locale + '/index.html')];
const rendered = new Map();
for (const locale of Object.keys(languages)) {
  const content = JSON.parse(await readFile(new URL('../src/content/' + locale + '.json', import.meta.url), 'utf8'));
  rendered.set(locale, renderPage(locale, content));
}
if (!rendered.has(defaultLanguage)) throw new Error('Invalid default language');
await checkOutput(fileURLToPath(output), allowed);
await mkdir(new URL('assets/', output), { recursive: true });
for (const {name, dir} of assets) {
  await copyFile(new URL('../src/' + dir + name, import.meta.url), new URL('assets/' + name, output));
}
for (const [locale, html] of rendered) {
  const dir = new URL(locale + '/', output);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('index.html', dir), html);
  if (locale === defaultLanguage) await writeFile(new URL('index.html', output), html);
}
await checkOutput(fileURLToPath(output), allowed, { complete: true });
console.log('Built / and locale routes ' + [...rendered.keys()].join(', ') + ' into dist/.');
