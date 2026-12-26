#!/usr/bin/env node
// One-off importer: copies the old Google Sites version of hasmarkstrand.com into
// Markdown files (src/content/en/...) and images (src/assets/import/...).
//
// Usage: node scripts/scrape-google-sites.mjs [--only /facilities/hot-tub]
//
// Notes
// - Google Sites image URLs are signed and expire quickly, so each page's images are
//   downloaded immediately after that page is fetched. `=s0` requests the largest
//   stored size (which is still a resized copy — originals come from the owner later).
// - The output is raw material for the Phase 3 rewrite, not final content.

import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const ORIGIN = 'https://www.hasmarkstrand.com';
const ROOT = path.resolve(import.meta.dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'src/content/en');
const ASSET_DIR = path.join(ROOT, 'src/assets/import');
const UA = 'Mozilla/5.0 (site-migration script)';

const onlyIdx = process.argv.indexOf('--only');
const only = onlyIdx > -1 ? process.argv[onlyIdx + 1] : null;

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

/** Collect every internal page path from the site navigation. */
function collectPaths(html) {
  const $ = cheerio.load(html);
  const paths = new Set();
  $('nav a[href], a[href]').each((_, a) => {
    let href = $(a).attr('href') ?? '';
    if (href.startsWith(ORIGIN)) href = href.slice(ORIGIN.length);
    if (!href.startsWith('/') || href.startsWith('//')) return;
    href = href.split(/[?#]/)[0].replace(/\/$/, '');
    if (href) paths.add(href);
  });
  return [...paths].sort();
}

/** Unwrap google.com/url?q=... redirect links. */
function cleanHref(href) {
  try {
    const u = new URL(href, ORIGIN);
    if (u.hostname.endsWith('google.com') && u.pathname === '/url' && u.searchParams.get('q')) {
      return cleanHref(u.searchParams.get('q'));
    }
    if (u.origin === ORIGIN) return u.pathname.replace(/\/$/, '') || '/';
    return u.toString();
  } catch {
    return href;
  }
}

function extFor(contentType) {
  if (contentType?.includes('png')) return 'png';
  if (contentType?.includes('gif')) return 'gif';
  if (contentType?.includes('webp')) return 'webp';
  return 'jpg';
}

async function downloadImage(src, destBase) {
  const url = src.replace(/=[^=/]*$/, '=s0');
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`image ${res.status}`);
  const ext = extFor(res.headers.get('content-type'));
  const file = `${destBase}.${ext}`;
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

const turndown = new TurndownService({
  headingStyle: 'atx',
  bulletListMarker: '-',
  emDelimiter: '*',
});
// Keep embeds as raw HTML so they still render before the Phase 3 rewrite.
turndown.keep(['iframe']);

async function importPage(pagePath) {
  const url = ORIGIN + pagePath;
  const html = await fetchText(url);
  const $ = cheerio.load(html);
  // Page content lives in top-level <section> elements (the last one is the footer).
  let main = $('section').filter((_, el) => !$(el).closest('footer').length);
  if (!main.length) {
    // Full-page embeds (e.g. the feedback form) have no sections.
    main = $('iframe[src*="docs.google.com/forms"]').first().wrap('<section></section>').parent();
  }
  if (!main.length) throw new Error('no content sections');

  const title =
    $('h1').first().text().trim() ||
    ($('title').text().split(' - ').pop() ?? '').trim() ||
    pagePath.split('/').pop();
  const slug = pagePath.replace(/^\//, '');
  const assetDir = path.join(ASSET_DIR, slug);
  const mdFile = path.join(CONTENT_DIR, `${slug}.md`);

  // Drop the page title (goes to frontmatter) and the Google Translate flag link.
  main.find('h1').first().remove();
  main.find('a[href*="translate.goog"]').closest('div').remove();

  // Headings: drop the "Copy heading link" buttons and flatten to plain text.
  main.find('[aria-label="Copy heading link"]').remove();
  main.find('h1, h2, h3, h4, h5, h6').each((_, h) => {
    const text = $(h).text().replace(/\s+/g, ' ').trim();
    if (text) $(h).text(text);
    else $(h).remove();
  });
  main.find('.CobnVe').remove(); // empty heading anchor targets

  // List items wrap their text in <p>, which makes Turndown emit loose lists.
  main.find('li > p').each((_, p) => $(p).replaceWith($(p).html() ?? ''));

  // Inline styles -> semantic tags, so Turndown keeps the emphasis.
  main.find('span[style]').each((_, el) => {
    const s = $(el).attr('style') ?? '';
    let inner = $(el).html() ?? '';
    if (/font-weight:\s*(700|bold)/.test(s)) inner = `<strong>${inner}</strong>`;
    if (/font-style:\s*italic/.test(s)) inner = `<em>${inner}</em>`;
    $(el).replaceWith(inner);
  });

  // Links: unwrap Google redirects; keep old internal paths (remapped in Phase 3).
  main.find('a[href]').each((_, a) => $(a).attr('href', cleanHref($(a).attr('href'))));

  // Embeds.
  const embeds = [];
  const maps = [];

  // "Custom embed" blocks keep their HTML in data-code (Google Maps iframes on this site).
  main.find('[data-code]').each((_, el) => {
    const code = $(el).attr('data-code') ?? '';
    const src = code.match(/src="([^"]+)"/)?.[1] ?? '';
    if (src.includes('google.com/maps/embed')) {
      const lng = Number(src.match(/!2d(-?[\d.]+)/)?.[1]);
      const lat = Number(src.match(/!3d(-?[\d.]+)/)?.[1]);
      const label = decodeURIComponent(src.match(/!1s0x[^!]+!2s([^!]+)/)?.[1] ?? '').replace(/\+/g, ' ');
      maps.push({ lat, lng, label });
      embeds.push(`map:${label}`);
      $(el).closest('.WIdY2d').replaceWith(
        `<p><iframe src="${src}" title="Map: ${label}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;aspect-ratio:4/3;border:0"></iframe></p>`,
      );
    } else {
      embeds.push(`custom:${src.slice(0, 60)}`);
      $(el).closest('.WIdY2d').replaceWith(`<p><em>TODO: custom embed from the old site — recreate in Phase 3.</em></p>`);
    }
  });

  // "Whole page embed" blocks are previews of an external page; keep them as a link.
  main.find('[aria-label^="Whole page embed"][data-url]').each((_, el) => {
    const href = $(el).attr('data-url');
    const label = ($(el).attr('aria-label') ?? '').replace(/^Whole page embed,?\s*/, '') || href;
    embeds.push(`link:${href}`);
    $(el).closest('.WIdY2d').replaceWith(`<p><a href="${href}">${label}</a></p>`);
  });

  // Image carousels: background-image divs, captions listed separately in the same order.
  main.each((_, section) => {
    const caps = $(section).find('.dVFkob').toArray().map((c) => $(c).text().trim());
    $(section).find('.dVFkob').remove();
    $(section)
      .find('.nQBJnb[style*="background-image"]')
      .each((i, el) => {
        const url = ($(el).attr('style') ?? '').match(/url\(([^)]+)\)/)?.[1];
        if (url) $(el).replaceWith(`<img src="${url}" alt="${caps[i] ?? ''}" data-caption="${caps[i] ?? ''}">`);
      });
  });

  // Remaining iframes: YouTube videos and the feedback form.
  main.find('iframe').each((_, el) => {
    const src = $(el).attr('src') ?? '';
    const yt = src.match(/youtube\.com\/embed\/([\w-]{6,})/);
    if (yt) {
      embeds.push(`youtube:${yt[1]}`);
      $(el).closest('.WIdY2d').replaceWith(
        `<p><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="YouTube video" loading="lazy" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe></p>`,
      );
    } else if (src.includes('docs.google.com/forms')) {
      embeds.push('google-form');
      $(el).replaceWith(
        `<iframe src="${src.split('?')[0]}?embedded=true" title="Feedback form" loading="lazy" style="width:100%;min-height:900px;border:0"></iframe>`,
      );
    } else {
      embeds.push(`unknown:${src.slice(0, 80)}`);
      $(el).replaceWith(`<p><em>TODO: embedded content from the old site — recreate in Phase 3.</em></p>`);
    }
  });

  // Images: download now (signed URLs expire), reference relatively from the Markdown.
  const imgs = main.find('img').toArray();
  if (imgs.length) {
    await rm(assetDir, { recursive: true, force: true });
    await mkdir(assetDir, { recursive: true });
  }
  let n = 0;
  for (const el of imgs) {
    const src = $(el).attr('src');
    if (!src || !src.includes('googleusercontent.com')) {
      $(el).remove();
      continue;
    }
    n += 1;
    const base = path.join(assetDir, String(n).padStart(2, '0'));
    try {
      const file = await downloadImage(src, base);
      const rel = path.relative(path.dirname(mdFile), file).split(path.sep).join('/');
      const alt = ($(el).attr('alt') || `${title} photo ${n}`).replace(/[[\]]/g, '');
      const caption = $(el).attr('data-caption');
      $(el).replaceWith(`<p><img src="${rel}" alt="${alt}"></p>${caption ? `<p><em>${caption}</em></p>` : ''}`);
    } catch (err) {
      console.warn(`  ! ${pagePath} image ${n}: ${err.message}`);
      $(el).remove();
    }
  }

  // Convert section by section so layout columns become separate blocks.
  const parts = main
    .toArray()
    .map((s) => turndown.turndown($.html(s)).trim())
    .filter(Boolean);
  let body = parts.join('\n\n');
  body = body
    .replace(/\*\*\s*\*\*/g, '')
    .replace(/^(\s*)(-|\d+\.)\s{2,}/gm, '$1$2 ')
    .replace(/^[ \t]+$/gm, '')
    .replace(/^\[\s*\]\([^)]*\)$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const frontmatter = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `oldUrl: ${JSON.stringify(url)}`,
    ...(maps.length ? [`maps: ${JSON.stringify(maps)}`] : []),
    'imported: true',
    '---',
    '',
  ].join('\n');

  await mkdir(path.dirname(mdFile), { recursive: true });
  await writeFile(mdFile, frontmatter + (body || '_This page was empty on the old site._') + '\n');
  return { pagePath, title, images: n, embeds, chars: body.length };
}

const home = await fetchText(ORIGIN + '/');
let paths = collectPaths(home);
if (only) paths = paths.filter((p) => p === only);

const report = [];
for (const p of paths) {
  try {
    const r = await importPage(p);
    report.push(r);
    console.log(`✓ ${p}  (${r.chars} chars, ${r.images} images${r.embeds.length ? ', ' + r.embeds.join(' ') : ''})`);
  } catch (err) {
    console.warn(`✗ ${p}: ${err.message}`);
  }
}
console.log(`\nImported ${report.length}/${paths.length} pages, ${report.reduce((a, r) => a + r.images, 0)} images.`);
