// Writes dist/sw.js (the offline service worker) from src/scripts/sw-template.js.
// Runs after `astro build` and Pagefind, so it can list every file that needs to be precached:
// shared CSS/JS/fonts in `core`, and per language every guide page plus its search index.
// Photos are not precached (too big); the service worker caches them as guests view them.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';

const DIST = 'dist';
const LANGS = ['en', 'de', 'da', 'es'];

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const url = (p) => '/' + relative(DIST, p).split('\\').join('/');

const files = walk(DIST);
const core = files
  .filter((p) => /^\/_astro\/.+\.(css|js|woff2)$/.test(url(p)) || /^\/patterns\/.+\.svg$/.test(url(p)) ||
    /^\/pagefind\/(pagefind\.js|pagefind-ui\.(js|css)|pagefind-worker\.js|pagefind-entry\.json)$/.test(url(p)) ||
    ['/favicon.svg'].includes(url(p)))
  .map(url);

const out = { core };
for (const lang of LANGS) {
  const pages = files
    .filter((p) => url(p).startsWith(`/${lang}/`) && p.endsWith('index.html'))
    // Skip the small redirect pages for old addresses.
    .filter((p) => !readFileSync(p, 'utf8').includes('http-equiv="refresh"'))
    .map((p) => url(p).replace(/index\.html$/, ''));
  const search = files
    .filter((p) => new RegExp(`^/pagefind/(index|fragment)/${lang}_|^/pagefind/(wasm\\.${lang}\\.pagefind|pagefind\\.${lang}_)`).test(url(p)))
    .map(url);
  out[lang] = [...pages, ...search];
}

// The version changes whenever any precached file changes, so browsers pick up the new worker.
const hash = createHash('sha256');
for (const list of Object.values(out)) for (const u of list) hash.update(u).update(readFileSync(join(DIST, u.endsWith('/') ? u + 'index.html' : u)));
const version = hash.digest('hex').slice(0, 12);

const sw = readFileSync('src/scripts/sw-template.js', 'utf8')
  .replace('__VERSION__', JSON.stringify(version))
  .replace('__FILES__', JSON.stringify(out));
writeFileSync(join(DIST, 'sw.js'), sw);
console.log(`sw.js ${version}: core ${core.length} files, ` + LANGS.map((l) => `${l} ${out[l].length}`).join(', '));
