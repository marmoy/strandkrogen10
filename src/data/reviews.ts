// Guest reviews quoted on the home page (components/Reviews.astro). Only add reviews the guest
// agreed to have quoted. Nothing is shown while the list is empty.
// Quotes are shown in the language they were written in, on every language version of the site.
//
// Example:
// { quote: 'Fantastic house, the kids loved the pool.', name: 'Anna', from: 'Germany', when: '2026-07', source: 'VillaVilla', lang: 'en' },

export interface Review {
  quote: string;
  /** First name, or e.g. "Family from Hamburg". */
  name: string;
  from?: string;
  /** Year and month of the stay, e.g. '2026-07'. */
  when?: string;
  source?: 'Novasol' | 'VillaVilla' | 'Google' | 'Direct';
  /** Language of the quote (en, de, da, es, nl, …). */
  lang: string;
}

export const reviews: Review[] = [];
