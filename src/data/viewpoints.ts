// Camera positions for the house photos, in floor-plan millimetres (origin at the
// north-west corner of the bedroom wing). `a` is the viewing direction in degrees,
// measured clockwise from east as drawn on the plan: 0 = east, 90 = south,
// 180 = west, 270 = north. The left (west) wing has the blue bedroom, the right
// wing the green one.
import type { Lang } from '../i18n/ui';

export interface Viewpoint { photo: string; x: number; y: number; a: number; cap: Record<Lang, string> }

export const viewpoints: Viewpoint[] = [
  { photo: 'indoor-02', x: 2660, y: 4900, a: 268, cap: { en: 'Bedroom hallway', de: 'Flur bei den Schlafzimmern', da: 'Gang ved soveværelserne', es: 'Pasillo de los dormitorios' } },
  { photo: 'bed-03', x: 2600, y: 2300, a: 200, cap: { en: 'Blue bedroom', de: 'Blaues Schlafzimmer', da: 'Blåt soveværelse', es: 'Dormitorio azul' } },
  { photo: 'bed-04', x: 12671, y: 4461, a: 200, cap: { en: 'Green bedroom', de: 'Grünes Schlafzimmer', da: 'Grønt soveværelse', es: 'Dormitorio verde' } },
  { photo: 'bath-02', x: 11950, y: 6300, a: 195, cap: { en: 'Bathroom', de: 'Badezimmer', da: 'Badeværelse', es: 'Baño' } },
  { photo: 'indoor-01', x: 11000, y: 8700, a: 300, cap: { en: 'Entrance with washing machine and dryer', de: 'Eingang mit Waschmaschine und Trockner', da: 'Entré med vaskemaskine og tørretumbler', es: 'Entrada con lavadora y secadora' } },
  { photo: 'bath-03', x: 12500, y: 11250, a: 280, cap: { en: 'Bathroom by the pool', de: 'Badezimmer am Pool', da: 'Badeværelse ved poolen', es: 'Baño junto a la piscina' } },
  { photo: 'activity-02', x: 3200, y: 5600, a: 72, cap: { en: 'Activity room', de: 'Aktivitätsraum', da: 'Aktivitetsrum', es: 'Sala de juegos' } },
  { photo: 'activity-03', x: 5600, y: 8800, a: 180, cap: { en: 'Pool table and table football', de: 'Billardtisch und Tischfußball', da: 'Billardbord og bordfodbold', es: 'Mesa de billar y futbolín' } },
  { photo: 'activity-04', x: 3800, y: 8300, a: 50, cap: { en: 'Bar table and doors to the kitchen and living room', de: 'Bartisch und Türen zur Küche und zum Wohnzimmer', da: 'Barbord og døre til køkken og stue', es: 'Mesa alta y puertas a la cocina y al salón' } },
  { photo: 'activity-01', x: 5000, y: 11150, a: 258, cap: { en: 'Activity room with TV, ladder and mezzanine', de: 'Aktivitätsraum mit TV, Leiter und Hochebene', da: 'Aktivitetsrum med tv, stige og hems', es: 'Sala de juegos con tele, escalera y altillo' } },
  { photo: 'kitchen-02', x: 6900, y: 9600, a: 0, cap: { en: 'Kitchen', de: 'Küche', da: 'Køkken', es: 'Cocina' } },
  { photo: 'kitchen-01', x: 10000, y: 9700, a: 192, cap: { en: 'Kitchen and dining area', de: 'Küche und Essbereich', da: 'Køkken og spiseområde', es: 'Cocina y comedor' } },
  { photo: 'kitchen-03', x: 7700, y: 13400, a: 275, cap: { en: 'Kitchen island seen from the dining table', de: 'Kücheninsel vom Esstisch aus', da: 'Køkkenø set fra spisebordet', es: 'Isla de cocina vista desde la mesa de comedor' } },
  { photo: 'living-04', x: 4000, y: 14900, a: 345, cap: { en: 'Dining table, with the pool room behind', de: 'Esstisch, dahinter der Poolraum', da: 'Spisebord med poolrummet bagved', es: 'Mesa de comedor, con la sala de la piscina detrás' } },
  { photo: 'living-01', x: 5600, y: 12300, a: 165, cap: { en: 'Living room', de: 'Wohnzimmer', da: 'Stue', es: 'Salón' } },
  { photo: 'living-03', x: 5300, y: 14300, a: 185, cap: { en: 'Corner sofa', de: 'Ecksofa', da: 'Hjørnesofa', es: 'Sofá rinconera' } },
  { photo: 'living-02', x: 1600, y: 13000, a: 22, cap: { en: 'Living room and dining table', de: 'Wohnzimmer und Esstisch', da: 'Stue og spisebord', es: 'Salón y mesa de comedor' } },
  { photo: 'outdoor-02', x: 1500, y: 21500, a: 325, cap: { en: 'Terrace', de: 'Terrasse', da: 'Terrasse', es: 'Terraza' } },
  { photo: 'activity-06', x: 15100, y: 19000, a: 105, cap: { en: 'Sauna', de: 'Sauna', da: 'Sauna', es: 'Sauna' } },
  { photo: 'outdoor-03', x: 16300, y: 24900, a: 208, cap: { en: 'Hot tub', de: 'Whirlpool', da: 'Spabad', es: 'Jacuzzi' } },
];
