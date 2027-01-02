import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One collection for all guide pages. Entry ids look like `en/facilities/hot-tub`:
// the first path segment is the language.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    /** Short line under the page's tile on section pages (a few words). */
    blurb: z.string().optional(),
    /** URL of the page on the old Google Sites version (for redirects). */
    oldUrl: z.string().url().optional(),
    /** Map pins recovered from the old Google Maps embeds. */
    maps: z
      .array(z.object({ lat: z.number(), lng: z.number(), label: z.string() }))
      .optional(),
    /** Navigation: which part of the guest journey, which group inside it, and sort order. */
    section: z.enum(['home', 'arrival', 'stay', 'area', 'departure', 'for']),
    group: z.string(),
    order: z.number().default(99),
    /** Lucide icon name (https://lucide.dev/icons). */
    icon: z.string().default('info'),
    /** Home page: welcome text over the hero photos (Markdown links allowed) and the photos' alt texts. */
    intro: z.string().optional(),
    heroAlts: z.array(z.string()).optional(),
    /** True while the page is still the raw import from Google Sites. */
    imported: z.boolean().default(false),
  }),
});

export const collections = { pages };
