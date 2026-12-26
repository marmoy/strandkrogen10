import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One collection for all guide pages. Entry ids look like `en/facilities/hot-tub`:
// the first path segment is the language.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    /** URL of the page on the old Google Sites version (for redirects). */
    oldUrl: z.string().url().optional(),
    /** Map pins recovered from the old Google Maps embeds. */
    maps: z
      .array(z.object({ lat: z.number(), lng: z.number(), label: z.string() }))
      .optional(),
    /** True while the page is still the raw import from Google Sites. */
    imported: z.boolean().default(false),
  }),
});

export const collections = { pages };
