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
 * floor plan (millimetres, same coordinates as src/data/floorplan.json). */
export const featured = [
  { slug: 'stay/swimming-pool', x: 14846, y: 15082 },
  { slug: 'stay/hot-tub', x: 14716, y: 23386 },
  { slug: 'stay/sauna', x: 15900, y: 19720 },
  { slug: 'stay/kitchen', x: 8300, y: 9600 },
  { slug: 'stay/trash', x: 9350, y: 10950 },
  { slug: 'stay/washing-machine', x: 13736, y: 7681 },
  { slug: 'stay/indoor-toys', x: 3000, y: 7700 },
  { slug: 'stay/terrace-heaters', x: 6000, y: 16900 },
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
