// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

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

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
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
    locales: ['en', 'de', 'da'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
