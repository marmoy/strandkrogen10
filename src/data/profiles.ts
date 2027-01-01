// Guest profiles ("Who's staying?"). Each profile has a landing page at /[lang]/for/[id]/
// (src/content/[lang]/for/[id].mdx) listing the guides and places below, in this order.
// Content is highlighted and put first for a profile; a few links are hidden (hiddenFor).

export const profiles = ['families', 'adults', 'business', 'celebrations'] as const;
export type Profile = (typeof profiles)[number];

export const profileIcon: Record<Profile, string> = {
  families: 'baby',
  adults: 'wine',
  business: 'briefcase-business',
  celebrations: 'party-popper',
};

/** Guide and place pages (slugs without language) that matter most to each profile. */
export const profilePages: Record<Profile, { house: string[]; area: string[] }> = {
  families: {
    house: ['stay/swimming-pool', 'stay/baby-equipment', 'stay/indoor-toys', 'stay/table-football', 'stay/pool-table', 'stay/hot-tub', 'stay/kitchen', 'stay/washing-machine', 'stay/google-tv'],
    area: ['area/beach', 'area/water-park', 'area/hasmark-playground', 'area/mini-golf', 'area/odense-zoo', 'area/bison-farm', 'area/otterup-playground', 'area/hasmark-grill', 'area/odense'],
  },
  adults: {
    house: ['stay/hot-tub', 'stay/sauna', 'stay/swimming-pool', 'stay/smart-speakers', 'stay/pool-table', 'stay/table-football', 'stay/terrace-heaters', 'stay/kitchen', 'stay/google-tv'],
    area: ['area/beach', 'area/padel', 'area/bowling', 'area/running', 'area/odense', 'area/first-camp-restaurant', 'area/pizzeria', 'area/hasmark-grill', 'area/supermarkets'],
  },
  business: {
    house: ['stay/apple-tv', 'stay/kitchen', 'stay/sauna', 'stay/hot-tub', 'stay/swimming-pool', 'stay/terrace-heaters', 'stay/pool-table'],
    area: ['area/padel', 'area/bowling', 'area/running', 'area/odense', 'area/supermarkets', 'area/pizzeria', 'area/first-camp-restaurant', 'area/beach'],
  },
  celebrations: {
    house: ['stay/smart-speakers', 'stay/kitchen', 'stay/terrace-heaters', 'stay/hot-tub', 'stay/swimming-pool', 'stay/apple-tv', 'stay/trash'],
    area: ['area/supermarkets', 'area/pizzeria', 'area/first-camp-restaurant', 'area/hasmark-grill', 'area/beach', 'area/picnic-area'],
  },
};

/** Links hidden for a profile (the pages themselves stay reachable, e.g. through search).
 * Applied by CSS on <html data-profile> (BaseLayout) to every element with a matching data-page. */
export const hiddenFor: Partial<Record<Profile, string[]>> = {
  business: ['stay/indoor-toys', 'stay/baby-equipment', 'area/hasmark-playground', 'area/otterup-playground'],
};

/** True if links to this page are hidden for the profile chosen in this browser (client side only). */
export function hiddenNow(slug: string) {
  const p = document.documentElement.dataset.profile as Profile | undefined;
  return !!p && !!hiddenFor[p]?.includes(slug);
}

/** Which profiles a page is for (reverse of profilePages). */
export function profilesFor(slug: string): Profile[] {
  return profiles.filter((p) => profilePages[p].house.includes(slug) || profilePages[p].area.includes(slug));
}

// Seasons. Decided in the browser from today's date (the site is built once, visited all year):
// summer = May–September, winter = November–March, April and October are neither.
export type Season = 'summer' | 'winter';

/** Pages that are at their best in one season. */
export const bestIn: Record<string, Season> = {
  'area/beach': 'summer',
  'area/water-park': 'summer',
  'area/mini-golf': 'summer',
  'area/hasmark-grill': 'summer',
  'area/first-camp-restaurant': 'summer',
  'area/picnic-area': 'summer',
  'stay/sauna': 'winter',
  'stay/hot-tub': 'winter',
  'stay/terrace-heaters': 'winter',
  'area/bowling': 'winter',
};

/** Pages that are closed outside the summer season (from the pages themselves). */
export const summerOnly = ['area/water-park', 'area/mini-golf', 'area/hasmark-grill', 'area/first-camp-restaurant'];

/** The homepage "this time of year" strip. */
export const seasonHighlights: Record<Season, string[]> = {
  summer: ['area/beach', 'area/water-park', 'area/mini-golf', 'stay/swimming-pool'],
  winter: ['stay/sauna', 'stay/hot-tub', 'stay/swimming-pool', 'area/bowling'],
};

/** Client-side helper (inlined into scripts): current season or null. */
export const seasonOf = (month: number): Season | null => (month >= 4 && month <= 8 ? 'summer' : month >= 10 || month <= 2 ? 'winter' : null);
