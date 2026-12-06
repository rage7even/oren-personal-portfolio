import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, readFile, rmdir, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { renderPage } from '../src/render.mjs';
import { checkOutput } from './output.mjs';
import { createPreview } from './serve.mjs';
import { assets, categories, certificate, contacts, defaultLanguage, languages, projects, sections, skillGroups, spokenLanguageCodes, technologyMarks } from '../src/config.mjs';

const localeCodes = Object.keys(languages);
const copies = Object.fromEntries(await Promise.all(localeCodes.map(async code => [
  code, JSON.parse(await readFile(new URL('../src/content/' + code + '.json', import.meta.url), 'utf8')),
])));
function checkShape(actual, reference, key) {
  if (typeof reference === 'string') {
    assert.equal(typeof actual, 'string', key);
    assert.ok(actual.trim(), key);
    return;
  }
  assert.ok(actual && typeof actual === 'object', key);
  assert.equal(Array.isArray(actual), Array.isArray(reference), key);
  assert.deepEqual(Object.keys(actual).sort(), Object.keys(reference).sort(), key);
  for (const part of Object.keys(reference)) checkShape(actual[part], reference[part], key + '.' + part);
}
for (const code of localeCodes) checkShape(copies[code], copies.en, code);
for (const index of [0, 1]) assert.equal(new Set(Object.values(copies).map(copy => copy.meta[index])).size, localeCodes.length);
assert.deepEqual(Object.values(copies).map(copy => copy.name), ['Oren Yerkinbek', 'Еркінбек Өрен', 'Еркинбек Орен', 'Oren Yerkinbek']);
assert.equal(projects.filter(p => p.role === 'team').map(p => p.id).join(','), 'stockroom,bank-marketing');
assert.deepEqual(skillGroups.learning.tools, ['Terraform', 'Ansible']);
console.log('PASS: Four matching content inventories, localized metadata and supplied names/ownership.');

const reverse = record => Object.fromEntries(Object.entries(record).reverse());
for (const [locale, original] of Object.entries(copies)) {
  const reordered = structuredClone(original);
  for (const key of ['courses', 'status', 'projects', 'nav']) reordered[key] = reverse(reordered[key]);
  reordered.work.filters = reverse(reordered.work.filters);
  reordered.skills.groups = reverse(reordered.skills.groups);
  reordered.skills.spokenLanguages = reverse(reordered.skills.spokenLanguages);
  assert.equal(renderPage(locale, reordered), renderPage(locale, original));
  delete reordered.courses.networks;
  assert.throws(() => renderPage(locale, reordered), /invalid keys in courses/);
}
console.log('PASS: Reordered locale keys preserve output; missing course key is rejected.');

const fixture = await mkdtemp(join(tmpdir(), 'oren-output-check-'));
const unrelated = join(fixture, 'unrelated.txt');
try {
  await writeFile(unrelated, 'preserve me');
  await assert.rejects(checkOutput(fixture, ['index.html']), /Unexpected build output entry/);
  assert.equal(await readFile(unrelated, 'utf8'), 'preserve me');
} finally {
  await unlink(unrelated);
  await rmdir(fixture);
}
console.log('PASS: Unexpected output file blocks the build check and remains untouched.');

const server = createPreview().listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
try {
  for (const locale of ['', ...localeCodes]) {
    const code = locale || defaultLanguage;
    const response = await fetch(origin + (locale ? '/' + locale + '/' : '/'));
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/html; charset=utf-8/);
    const html = await response.text();
    assert.equal(html, renderPage(code, copies[code]));
    assert.ok(html.includes('<html lang="' + code + '">'));
    assert.equal((html.match(/data-project="/g) ?? []).length, projects.length);
    for (const anchor of [...sections, 'privacy', 'main']) assert.ok(html.includes('id="' + anchor + '"'), anchor);
    for (const target of localeCodes) assert.ok(html.includes('href="/' + target + '/" data-locale='));
    assert.equal((html.match(/data-skills="/g) ?? []).length, Object.keys(skillGroups).length);
    for (const group of Object.values(skillGroups)) for (const skill of group.tools) {
      assert.ok(html.includes('<span class="tech-name">' + skill + '</span>'), skill);
    }
    const displayedMarks = [...html.matchAll(/<img src="\/assets\/tech-([a-z]+)\.svg" alt=""/g)].map(match => match[1]);
    for (const mark of Object.values(technologyMarks)) assert.ok(displayedMarks.includes(mark), mark);
    assert.deepEqual([...html.matchAll(/data-spoken="([a-z]+)"/g)].map(match => match[1]), spokenLanguageCodes);
    assert.ok(html.includes('data-locale="ja"'));
    for (const [spokenCode, level] of [['ru', 'B2'], ['en', 'B1']]) {
      assert.equal(copies[code].skills.spokenLanguages[spokenCode].level, level);
    }
    for (const category of ['all', ...categories]) assert.ok(html.includes('data-filter="' + category + '"'));
    assert.ok(html.includes('data-copy="erkinbekoren@gmail.com"'));
    assert.ok(html.includes('id="reduce-motion"'));
    assert.match(html, /<canvas[^>]*aria-hidden="true"/);
    for (const contact of Object.values(contacts)) assert.ok(html.includes('href="' + contact + '"'));
    for (const {demo} of projects) if (demo) assert.ok(html.includes('href="' + demo + '"'));
    const achievements = html.match(/<section id="activities"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(achievements);
    for (const value of [
      copies[code].activity.result, copies[code].activity.certificate.summary,
      copies[code].activity.certificate.view, certificate.title, certificate.issuer, certificate.recipient,
      'datetime="' + certificate.issued + '"', 'href="' + certificate.url + '"',
      '/assets/agentic-football.webp', '/assets/samsung-innovation-campus.svg',
    ]) assert.ok(achievements.includes(value), value);
    assert.doesNotMatch(html, /<(iframe|form)\b/);
    const education = html.match(/<section id="education"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(education);
    for (const [file, key] of [['kalpe-school', 'kalpeSchool'], ['dostyq-school', 'dostyqSchool'], ['kbtu-campus', 'kbtuCampus']]) {
      assert.ok(education.includes('/assets/' + file + '.webp'), file);
      assert.ok(education.includes('alt="' + copies[code].alt[key] + '"'), key);
    }
    assert.ok(education.includes(copies[code].education.dostyqLabel), 'Dostyq grade and location');
    for (const {name: photo, type} of assets) if (type === 'image/webp') assert.ok(html.includes('/assets/' + photo));
  }
  for (const {name, type} of assets) {
    const response = await fetch(origin + '/assets/' + name);
    assert.equal(response.status, 200);
    assert.ok(response.headers.get('content-type').startsWith(type));
  }
  for (const path of ['/src/config.mjs', '/README.md', '/.evidence/', '/missing']) {
    assert.equal((await fetch(origin + path)).status, 404);
  }
  console.log('PASS: Five routes, HTML and section parity, project/skill/filter markup, contact/demo links, assets and private boundaries.');
} finally {
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
}
