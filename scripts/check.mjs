import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createPreview } from './serve.mjs';
import { contacts, defaultLanguage, languages, projects, sections, skillGroups } from '../src/config.mjs';

const localeCodes = Object.keys(languages);
const copies = await Promise.all(localeCodes.map(async code =>
  JSON.parse(await readFile(new URL('../src/content/' + code + '.json', import.meta.url), 'utf8'))));
function checkShape(actual, reference, key) {
  if (typeof reference === 'string') {
    assert.equal(typeof actual, 'string', key);
    assert.ok(actual.trim(), key);
  } else {
    assert.ok(actual && typeof actual === 'object', key);
    assert.equal(Array.isArray(actual), Array.isArray(reference), key);
    assert.deepEqual(Object.keys(actual).sort(), Object.keys(reference).sort(), key);
    for (const part of Object.keys(reference)) checkShape(actual[part], reference[part], key + '.' + part);
  }
}
for (const [index, copy] of copies.entries()) checkShape(copy, copies[0], localeCodes[index]);
assert.equal(new Set(copies.map(copy => copy.meta[0])).size, 3);
assert.equal(new Set(copies.map(copy => copy.meta[1])).size, 3);
console.log('PASS: Three matching translation inventories and distinct locale metadata.');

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
    assert.ok(html.includes('<html lang="' + code + '">'));
    assert.ok(html.includes('<meta name="description" content="'));
    assert.ok(html.includes('data-locale="' + code + '"'));
    assert.equal((html.match(/class="project"/g) ?? []).length, projects.length);
    for (const anchor of [...sections, 'privacy', 'main']) assert.ok(html.includes('id="' + anchor + '"'), anchor);
    for (const target of localeCodes) assert.ok(html.includes('href="/' + target + '/" data-locale='));
    assert.equal((html.match(/class="skill-group"/g) ?? []).length, skillGroups.length);
    for (const skill of skillGroups.flat()) assert.ok(html.includes('<li>' + skill + '</li>'), skill);
    for (const contact of Object.values(contacts)) assert.ok(html.includes('href="' + contact + '"'));
    for (const { demoCandidate } of projects) if (demoCandidate) assert.ok(!html.includes(demoCandidate));
    for (const { demo } of projects) if (demo) assert.ok(html.includes('href="' + demo + '"'));
    assert.doesNotMatch(html, /<(img|iframe|form)\b/);
  }
  for (const [path, contentType] of [['style.css', 'text/css'], ['site.js', 'text/javascript']]) {
    const response = await fetch(origin + '/assets/' + path);
    assert.equal(response.status, 200);
    assert.ok(response.headers.get('content-type').startsWith(contentType));
  }
  for (const path of ['/src/config.mjs', '/README.md', '/.evidence/', '/missing']) {
    assert.equal((await fetch(origin + path)).status, 404);
  }
  console.log('PASS: Four local routes, locale metadata/anchors, five cards per page, technology badges, contact and demo link rules, and public file boundaries.');
} finally {
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
}
