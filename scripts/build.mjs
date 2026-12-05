import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { languages, defaultLanguage } from '../src/config.mjs';
import { renderPage } from '../src/render.mjs';

const output = new URL('../dist/', import.meta.url);
await mkdir(new URL('assets/', output), { recursive: true });
for (const file of ['style.css', 'site.js']) {
  await copyFile(new URL('../src/' + file, import.meta.url), new URL('assets/' + file, output));
}
for (const locale of Object.keys(languages)) {
  const copy = JSON.parse(await readFile(new URL('../src/content/' + locale + '.json', import.meta.url), 'utf8'));
  const dir = new URL(locale + '/', output);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('index.html', dir), renderPage(locale, copy));
  if (locale === defaultLanguage) await writeFile(new URL('index.html', output), renderPage(locale, copy));
}
console.log('Built /, /en/, /kk/, and /ru/ into dist/.');
