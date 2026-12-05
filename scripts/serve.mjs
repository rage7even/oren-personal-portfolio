import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const root = new URL('../dist/', import.meta.url);
const files = new Map([
  ['/', ['index.html', 'text/html']],
  ...['en', 'kk', 'ru'].map(lang => ['/' + lang + '/', [lang + '/index.html', 'text/html']]),
  ['/assets/style.css', ['assets/style.css', 'text/css']],
  ['/assets/site.js', ['assets/site.js', 'text/javascript']],
  ...['oren.webp', 'agentic-football.webp', 'kbtu.webp', 'site.webp'].map(name => ['/assets/' + name, ['assets/' + name, 'image/webp']]),
]);

export function createPreview() {
  return createServer(async (request, response) => {
    const path = request.url.split('?')[0];
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    if (['/en', '/kk', '/ru'].includes(path)) {
      response.writeHead(308, { Location: path + '/' }).end();
      return;
    }
    const entry = files.get(path);
    if (!entry) {
      response.writeHead(404).end('Not found');
      return;
    }
    try {
      const body = await readFile(new URL(entry[0], root));
      response.writeHead(200, { 'Content-Type': entry[1] + (entry[1].startsWith('text/') ? '; charset=utf-8' : '') });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch {
      response.writeHead(500).end('Build the site before starting the preview.');
    }
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const port = Number(process.env.PORT || 4173);
  createPreview().listen(port, '127.0.0.1', () => console.log('Local preview: http://127.0.0.1:' + port + '/'));
}
