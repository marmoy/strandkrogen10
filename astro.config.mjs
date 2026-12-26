// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Until the domain cutover the site lives at https://marmoy.github.io/strandkrogen10/.
// At cutover: site -> 'https://www.hasmarkstrand.com', base -> '/', add public/CNAME.
const SITE = 'https://marmoy.github.io';
const BASE = '/strandkrogen10';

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
  integrations: [mdx()],
  markdown: { rehypePlugins: [rehypeBaseLinks] },
  i18n: {
    locales: ['en', 'de', 'da'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
