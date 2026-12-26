// @ts-check
import { defineConfig } from 'astro/config';

// Until the domain cutover the site lives at https://marmoy.github.io/strandkrogen10/.
// At cutover: site -> 'https://www.hasmarkstrand.com', remove `base`, add public/CNAME.
export default defineConfig({
  site: 'https://marmoy.github.io',
  base: '/strandkrogen10',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['en', 'de', 'da'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true },
  },
});
