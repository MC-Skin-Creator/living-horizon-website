/*
 * Refreshes public/data/snapshot.json: the copy of every source the page shows first, and
 * keeps when a source cannot be reached from the visitor's browser. Run by the deploy
 * workflow before each build (and daily), or by hand: `npm run snapshot` (Node 24).
 * A source that fails keeps its previous value.
 */
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { SITE as Site } from '../src/app/config/site.ts';
import type {
  SOURCES as Sources,
  SourceKey,
  fetchSource as FetchSource,
} from '../src/app/data/sources.ts';

// The app's modules, bundled the way the app is: their imports carry no file extension, which
// Node cannot resolve on its own (importing site.ts straight failed on '../i18n/languages',
// and every daily refresh kept the snapshot of October 2026).
const bundle = await build({
  stdin: {
    contents: `
      export { SITE } from './src/app/config/site';
      export { SOURCES, fetchSource } from './src/app/data/sources';
    `,
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
  logLevel: 'error',
});
const { SITE, SOURCES, fetchSource } = (await import(
  'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64')
)) as { SITE: typeof Site; SOURCES: typeof Sources; fetchSource: typeof FetchSource };

const OUT = new URL('../public/data/snapshot.json', import.meta.url);

const previous = await readFile(OUT, 'utf8')
  .then((text) => JSON.parse(text))
  .catch(() => ({}));

const token = process.env['GITHUB_TOKEN'];
const next: Record<string, unknown> = { ...previous };
let failures = 0;

for (const key of Object.keys(SOURCES) as SourceKey[]) {
  const source = SOURCES[key];
  // GitHub's API: the releases, the open pull requests, and the issues the compatible mods are
  // read from.
  // A name of its own: Cloudflare, in front of api.curse.tools, refuses Node's default one.
  const headers: Record<string, string> = { 'User-Agent': 'living-horizon-website (snapshot)' };
  const onGitHub = key === 'github' || key === 'pulls' || key === 'compat';
  if (onGitHub && token) headers['Authorization'] = `Bearer ${token}`;
  const init = { headers };
  const value = await fetchSource(source as any, SITE, init);
  if (value === undefined) {
    failures++;
    console.warn(`snapshot: ${key} unreachable, keeping the previous value`);
    continue;
  }
  next[key] = value;
  console.log(`snapshot: ${key} ok`);
}

next['fetchedAt'] = new Date().toISOString();
await mkdir(dirname(OUT.pathname), { recursive: true });
await writeFile(OUT, JSON.stringify(next) + '\n');
console.log(`snapshot: written, ${failures} source(s) kept from before`);
