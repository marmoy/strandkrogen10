// Places shown on the map in "The area" (AreaMap). Names and icons come from the linked guide page;
// set `name` for a specific place (e.g. one of several supermarkets) and `icon` to override the page icon.
// cat: the category (pin colour). zone: 'walk' = walking distance from the house, 'otterup' = about 10 min by car, 'further' = 20–30 min.
// Coordinates from OpenStreetMap (© OpenStreetMap contributors, ODbL) unless noted.

export const zones = ['walk', 'otterup', 'further'] as const;
export type Zone = (typeof zones)[number];

/** Categories, each with its own pin colour on the map (and in the list next to it). */
export const categories = {
  nature: '#1f5f7a', // beach and outdoors
  food: '#c2410c',
  shopping: '#3f7a2e',
  fun: '#7c3aed', // activities and day trips
  kids: '#a15c07', // playgrounds
} as const;
export type Category = keyof typeof categories;

export interface Place {
  page: string;
  zone: Zone;
  cat: Category;
  lat: number;
  lng: number;
  /** A specific place on the page (one string, or per language). */
  name?: string | Record<'en' | 'de' | 'da' | 'es', string>;
  icon?: string;
  /** Section on the page to link to (heading id, the same in every language). */
  anchor?: string;
  /** Byline under the name (default: the page title). */
  sub?: Record<'en' | 'de' | 'da' | 'es', string>;
}

export const places: Place[] = [
  // Walking distance (Hasmark)
  { page: 'area/beach', zone: 'walk', cat: 'nature', lat: 55.566202, lng: 10.455144 },
  { page: 'area/water-park', zone: 'walk', cat: 'fun', lat: 55.56328, lng: 10.45553, name: 'First Camp Hasmark Strand' },
  { page: 'area/mini-golf', zone: 'walk', cat: 'fun', lat: 55.564952, lng: 10.454705, name: 'Hasmark Minigolf' },
  { page: 'area/hasmark-grill', zone: 'walk', cat: 'food', lat: 55.56465, lng: 10.45499 },
  { page: 'area/first-camp-restaurant', zone: 'walk', cat: 'food', lat: 55.56307, lng: 10.45565, name: { en: 'First Camp bistro', de: 'First Camp Bistro', da: 'First Camp bistro', es: 'Bistró de First Camp' } },
  { page: 'area/supermarkets', zone: 'walk', cat: 'shopping', lat: 55.56287, lng: 10.45497, name: { en: 'First Camp shop', de: 'First Camp Laden', da: 'First Camp købmand', es: 'Tienda de First Camp' }, icon: 'store' },
  { page: 'area/picnic-area', zone: 'walk', cat: 'nature', lat: 55.56458, lng: 10.45668, name: 'Hasmark Strandoase' },
  { page: 'area/hasmark-playground', zone: 'walk', cat: 'kids', lat: 55.56472, lng: 10.45700, name: 'Hasmark Strandoase' },
  { page: 'area/hasmark-playground', zone: 'walk', cat: 'kids', lat: 55.56242, lng: 10.45446, name: { en: 'First Camp playground', de: 'Spielplatz bei First Camp', da: 'Legepladsen ved First Camp', es: 'Parque infantil de First Camp' } },
  { page: 'area/running', zone: 'walk', cat: 'nature', lat: 55.5675, lng: 10.45266, name: { en: 'The dike path', de: 'Der Deichweg', da: 'Digestien', es: 'El camino del dique' } },
  // About 10 minutes by car (Otterup)
  { page: 'area/supermarkets', zone: 'otterup', cat: 'shopping', lat: 55.51727, lng: 10.39851, name: 'REMA 1000' },
  { page: 'area/supermarkets', zone: 'otterup', cat: 'shopping', lat: 55.51538, lng: 10.39775, name: 'SuperBrugsen' },
  { page: 'area/supermarkets', zone: 'otterup', cat: 'shopping', lat: 55.51345, lng: 10.39975, name: 'MENY' },
  { page: 'area/supermarkets', zone: 'otterup', cat: 'shopping', lat: 55.50973, lng: 10.40046, name: 'Netto' },
  { page: 'area/supermarkets', zone: 'otterup', cat: 'shopping', lat: 55.51043, lng: 10.40066, name: '365discount' },
  { page: 'area/pizzeria', zone: 'otterup', cat: 'food', lat: 55.5111, lng: 10.39983, name: 'Otterup Pizzeria' },
  { page: 'area/otterup-playground', zone: 'otterup', cat: 'kids', lat: 55.51372, lng: 10.39584 },
  { page: 'area/padel', zone: 'otterup', cat: 'fun', lat: 55.5065, lng: 10.39568, name: 'Otterup Padel' },
  { page: 'area/bowling', zone: 'otterup', cat: 'fun', lat: 55.5071, lng: 10.39507, name: 'Bielers' },
  { page: 'area/second-hand', zone: 'otterup', cat: 'fun', lat: 55.5048, lng: 10.39496, name: 'Kirkens Korshær Genbrug' },
  // 20–30 minutes by car (Odense area)
  // Odense: one page, each place links to its section (headings are the same in every language).
  { page: 'area/odense', zone: 'further', cat: 'fun', lat: 55.398396, lng: 10.390691, name: 'H.C. Andersens Hus', icon: 'book-open', anchor: 'hc-andersens-hus', sub: { en: 'Fairy-tale museum', de: 'Märchenmuseum', da: 'Eventyrmuseum', es: 'Museo de los cuentos' } },
  { page: 'area/odense', zone: 'further', cat: 'fun', lat: 55.394531, lng: 10.387268, name: 'H.C. Andersens Barndomshjem', icon: 'feather', anchor: 'hc-andersens-barndomshjem', sub: { en: "Andersen's childhood home", de: 'Andersens Elternhaus', da: 'Andersens barndomshjem', es: 'Casa de la infancia de Andersen' } },
  { page: 'area/odense', zone: 'further', cat: 'fun', lat: 55.402808, lng: 10.385971, name: 'Danmarks Jernbanemuseum', icon: 'train-front', anchor: 'danmarks-jernbanemuseum', sub: { en: 'Railway museum', de: 'Eisenbahnmuseum', da: 'Jernbanemuseum', es: 'Museo del ferrocarril' } },
  { page: 'area/odense', zone: 'further', cat: 'fun', lat: 55.396053, lng: 10.380803, name: 'Brandts', icon: 'palette', anchor: 'brandts', sub: { en: 'Art & photo museum', de: 'Kunst- & Fotomuseum', da: 'Kunst- og fotomuseum', es: 'Museo de arte y fotografía' } },
  { page: 'area/odense', zone: 'further', cat: 'fun', lat: 55.36535, lng: 10.383479, name: 'Den Fynske Landsby', icon: 'tractor', anchor: 'den-fynske-landsby', sub: { en: 'Open-air village museum', de: 'Freilichtmuseum', da: 'Frilandsmuseum', es: 'Museo al aire libre' } },
  { page: 'area/odense', zone: 'further', cat: 'fun', lat: 55.392097, lng: 10.380681, name: 'Odense Aafart', icon: 'sailboat', anchor: 'odense-aafart', sub: { en: 'River boat trips', de: 'Bootsfahrten auf dem Fluss', da: 'Sejlture på åen', es: 'Paseos en barco por el río' } },
  { page: 'area/odense', zone: 'further', cat: 'nature', lat: 55.390769, lng: 10.383311, name: 'Munke Mose', icon: 'trees', anchor: 'munke-mose', sub: { en: 'Riverside park', de: 'Park am Fluss', da: 'Park ved åen', es: 'Parque junto al río' } },
  { page: 'area/odense', zone: 'further', cat: 'fun', lat: 55.406912, lng: 10.382574, name: 'Odense Havnebad', icon: 'person-swimming', anchor: 'odense-havnebad', sub: { en: 'Harbour bath', de: 'Hafenbad', da: 'Havnebad', es: 'Piscina del puerto' } },
  { page: 'area/odense', zone: 'further', cat: 'food', lat: 55.404304, lng: 10.382713, name: 'Storms Pakhus', icon: 'utensils', anchor: 'storms-pakhus', sub: { en: 'Street food hall', de: 'Streetfood-Halle', da: 'Streetfood-hal', es: 'Mercado de street food' } },
  { page: 'area/odense', zone: 'further', cat: 'kids', lat: 55.404165, lng: 10.421342, name: "Leo's Legeland", icon: 'blocks', anchor: 'leos-legeland', sub: { en: 'Indoor play centre', de: 'Indoor-Spielplatz', da: 'Indendørs legeland', es: 'Parque de juegos cubierto' } },
  { page: 'area/odense', zone: 'further', cat: 'fun', lat: 55.405465, lng: 10.390721, name: 'JumpingFun', icon: 'tabler:jump-rope', anchor: 'jumpingfun', sub: { en: 'Trampoline park', de: 'Trampolinpark', da: 'Trampolinpark', es: 'Parque de trampolines' } },
  { page: 'area/odense-zoo', zone: 'further', cat: 'fun', lat: 55.37713, lng: 10.37357 },
  { page: 'area/bison-farm', zone: 'further', cat: 'fun', lat: 55.45605, lng: 10.19576 },
];
