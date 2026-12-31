// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync } from 'node:fs';

// Served from the custom domain (see public/CNAME and the repo's Pages settings).
const SITE = 'https://www.hasmarkstrand.com';
const BASE = '/';

/**
 * Content links are written root-relative (e.g. `/en/stay/kitchen/`), so they keep working
 * whatever `base` is. This rehype plugin prefixes them with the base path at build time.
 */
function rehypeBaseLinks() {
  const prefix = BASE.replace(/\/$/, '');
  /** @param {any} node */
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const href = node.properties?.href;
      if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//') && !href.startsWith(prefix + '/')) {
        node.properties.href = prefix + href;
      }
    }
    node.children?.forEach(walk);
  };
  return walk;
}

/**
 * The sections were renamed (arrive → arrival, leave → departure). The old addresses
 * forward to the new ones so earlier links and QR codes keep working.
 */
const renamed = { arrive: 'arrival', leave: 'departure' };
/** @type {Record<string, string>} */
const redirects = {};
for (const lang of ['en', 'de', 'da']) {
  for (const [from, to] of Object.entries(renamed)) {
    redirects[`/${lang}/${from}`] = `/${lang}/${to}/`;
    for (const file of readdirSync(`src/content/${lang}/${to}`)) {
      const slug = file.replace(/\.mdx?$/, '');
      redirects[`/${lang}/${from}/${slug}`] = `/${lang}/${to}/${slug}/`;
    }
  }
}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  redirects,
  integrations: [
    mdx(),
    sitemap({
      // Only the real guide pages: no old-URL redirect pages, language picker or search page.
      filter: (page) => /\/(en|de|da)\//.test(page) && !/\/search\/$/.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en-GB', de: 'de-DE', da: 'da-DK' } },
    }),
  ],
  markdown: { rehypePlugins: [rehypeBaseLinks] },
  i18n: {
    locales: ['en', 'de', 'da', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
