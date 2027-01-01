// Navigation structure and helpers for looking up guide pages per language.
import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, langs, type Lang } from '../i18n/ui';

export type Page = CollectionEntry<'pages'>;
export type SectionKey = 'arrival' | 'stay' | 'area' | 'departure';

/** The guest journey: sections in order, each with its groups in order. */
/**
 * `inline`: a page shown in full on the section page itself (instead of only as a tile).
 * `map`: show the map of all places (src/data/places.ts) on the section page.
 */
export const sections: { key: SectionKey; icon: string; groups: string[]; inline?: string; map?: boolean }[] = [
  { key: 'arrival', icon: 'luggage', groups: ['arrival'] },
  { key: 'stay', icon: 'sofa', groups: ['house', 'wellness', 'entertainment', 'appliances', 'help'] },
  { key: 'area', icon: 'map', groups: ['hasmark', 'food', 'otterup', 'further'], map: true },
  { key: 'departure', icon: 'tabler:door-exit', groups: ['departure'], inline: 'departure/check-out' },
];

/** Topics featured on the home page ("In the house"), with where their pin goes on the
 * floor plan (millimetres, same coordinates as src/data/floorplan.json). `at` lists one or
 * more pin positions (e.g. one per speaker). */
export const featured: { slug: string; at: [number, number][] }[] = [
  { slug: 'stay/swimming-pool', at: [[14846, 15082]] },
  { slug: 'stay/hot-tub', at: [[14716, 23386]] },
  { slug: 'stay/sauna', at: [[15900, 19720]] },
  { slug: 'stay/kitchen', at: [[8300, 8650]] },
  { slug: 'stay/boiling-water', at: [[7950, 10550]] },
  { slug: 'stay/trash', at: [[9800, 10300]] },
  { slug: 'stay/washing-machine', at: [[13736, 7681]] },
  { slug: 'stay/baby-equipment', at: [[12350, 7681]] },
  { slug: 'stay/smart-speakers', at: [[6230, 7860], [10230, 11600]] },
  { slug: 'stay/pool-table', at: [[2030, 8800]] },
  { slug: 'stay/table-football', at: [[1100, 6525]] },
  { slug: 'stay/indoor-toys', at: [[6150, 5550]] },
  { slug: 'stay/apple-tv', at: [[5100, 6500]] },
  { slug: 'stay/google-tv', at: [[2050, 11900], [4300, 5450]] },
  { slug: 'stay/terrace-heaters', at: [[6000, 16900]] },
];

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Builds a URL inside the site, respecting the configured base path. */
export function href(path: string) {
  return `${BASE}/${path.replace(/^\//, '')}`;
}

/** URL of a page (slug without language) in a language. */
export function pageUrl(lang: Lang, slug: string) {
  return slug === 'home' || slug === '' ? href(`${lang}/`) : href(`${lang}/${slug}/`);
}

/** Splits an entry id like `de/stay/hot-tub` into language and slug. */
export function splitId(id: string) {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}

export interface LocalizedPage {
  slug: string;
  entry: Page;
  /** True when no translation exists and the English page is used instead. */
  fallback: boolean;
}

let cache: Promise<Page[]> | undefined;
const all = () => (cache ??= getCollection('pages'));

/** All pages for a language; untranslated pages fall back to English. */
export async function getPages(lang: Lang): Promise<LocalizedPage[]> {
  const entries = await all();
  const bySlug = new Map<string, LocalizedPage>();
  for (const entry of entries) {
    const { lang: l, slug } = splitId(entry.id);
    if (l === defaultLang && !bySlug.has(slug)) bySlug.set(slug, { slug, entry, fallback: lang !== defaultLang });
    if (l === lang) bySlug.set(slug, { slug, entry, fallback: false });
  }
  return [...bySlug.values()].sort((a, b) => a.entry.data.order - b.entry.data.order);
}

export async function getPage(lang: Lang, slug: string) {
  return (await getPages(lang)).find((p) => p.slug === slug);
}

export function inGroup(pages: LocalizedPage[], group: string) {
  return pages.filter((p) => p.entry.data.group === group && p.entry.data.section !== 'home');
}

export { langs };
