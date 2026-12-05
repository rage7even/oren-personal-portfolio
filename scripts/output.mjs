import { lstat, readdir } from 'node:fs/promises';
import { join } from 'node:path';

// Reject unfamiliar entries rather than removing files from the user's workspace.
export async function checkOutput(root, files, { complete = false } = {}) {
  const expected = new Set(files);
  const directories = new Set(files.flatMap(file =>
    file.split('/').slice(0, -1).map((_, index, parts) => parts.slice(0, index + 1).join('/'))));
  const seen = new Set();
  async function visit(relative) {
    const path = join(root, relative);
    const stat = await lstat(path).catch(error => {
      if (error.code === 'ENOENT' && !relative && !complete) return null;
      throw error;
    });
    if (!stat) return;
    if (stat.isDirectory() && (!relative || directories.has(relative))) {
      for (const child of await readdir(path)) await visit(relative ? relative + '/' + child : child);
    } else if (stat.isFile() && stat.nlink === 1 && expected.has(relative)) {
      seen.add(relative);
    } else {
      throw new Error('Unexpected build output entry (left untouched): ' + path);
    }
  }
  await visit('');
  if (complete) {
    for (const file of expected) if (!seen.has(file)) throw new Error('Missing build output: ' + file);
  }
}
