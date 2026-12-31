// Trash sorting at Strandkrogen 10, in every language. The trash page (TrashGuide) is
// generated from this file: the cards (one per type) and the item search.
// Rules follow Nordfyns Kommune and the national Danish sorting pictograms.
import type { Lang } from '../i18n/ui';

type Text = Record<Lang, string>;
export type CardKey = 'food' | 'residual' | 'plastic' | 'paper' | 'glass' | 'pant' | 'special';
/** Where a type ends up. Labels: `trash.dest.*` in src/i18n/ui.ts. */
export type Dest = 'darkBin' | 'greenBin' | 'station' | 'store' | 'centre';

export interface Card {
  key: CardKey;
  /** Pictogram images in src/assets/import/trash (empty: use `icon`). */
  signs: string[];
  signAlt?: Text;
  icon?: string;
  color: string;
  name: Text;
  /** The Danish name, as on the signs. */
  dk: string;
  yes: Text;
  no?: Text;
  /** First step, in the house. */
  how: Text;
  howIcon: string;
  /** `how` and `dest` are alternatives ("Take it home, or …"), so no arrow between them. */
  either?: boolean;
  dest: Dest;
}

export interface Item {
  name: Text;
  card: CardKey;
  /** Pictogram for this item, if not the card's first one (e.g. metal on the glass & metal card). */
  sign?: string;
  note?: Text;
  /** Other words guests might search for. */
  also?: Partial<Record<Lang, string[]>>;
}

/** Destinations that have their own section on the page (ids set in the trash page). */
export const dests: Record<Dest, { href?: string }> = {
  darkBin: { href: '#driveway-bins' },
  greenBin: { href: '#driveway-bins' },
  station: { href: '#recycling-station' },
  store: { href: '#pant' },
  centre: { href: '#recycling-centre' },
};

const SORT: Text = { en: 'Sorting station', de: 'Sortierstation', da: 'Sorteringsstation', es: 'Estación de separación' };

export const cards: Card[] = [
  {
    key: 'food', signs: ['06.jpg'], color: '#1f9e4a',
    name: { en: 'Food waste', de: 'Lebensmittelabfälle', da: 'Madaffald', es: 'Residuos orgánicos' }, dk: 'Madaffald',
    yes: {
      en: 'Leftovers, peel, bread, coffee grounds and filters, tea bags, eggshells, bones, shrimp shells, greasy kitchen roll.',
      de: 'Essensreste, Schalen, Brot, Kaffeesatz und -filter, Teebeutel, Eierschalen, Knochen, Krabbenschalen, fettiges Küchenpapier.',
      da: 'Madrester, skræller, brød, kaffegrums og -filtre, teposer, æggeskaller, ben, rejeskaller, fedtet køkkenrulle.',
      es: 'Restos de comida, peladuras, pan, posos y filtros de café, bolsitas de té, cáscaras de huevo, huesos, cáscaras de gamba, papel de cocina con grasa.',
    },
    no: {
      en: 'packaging, nappies, cat litter, mussel shells.',
      de: 'Verpackungen, Windeln, Katzenstreu, Muschelschalen.',
      da: 'emballage, bleer, kattegrus, muslingeskaller.',
      es: 'envases, pañales, arena para gatos, conchas de mejillón.',
    },
    how: { en: 'Green bag only', de: 'Nur grüner Beutel', da: 'Kun grøn pose', es: 'Solo bolsa verde' }, howIcon: 'shopping-bag',
    dest: 'darkBin',
  },
  {
    key: 'residual', signs: ['02.jpg'], color: '#222a30',
    name: { en: 'Residual waste', de: 'Restmüll', da: 'Restaffald', es: 'Resto' }, dk: 'Restaffald',
    yes: {
      en: 'Everything that doesn’t fit another type: pizza boxes, nappies, wet wipes, crisp bags, gift wrap, corks, cigarette butts, cold barbecue charcoal, vacuum cleaner bags.',
      de: 'Alles, was in keine andere Sorte passt: Pizzakartons, Windeln, Feuchttücher, Chipstüten, Geschenkpapier, Korken, Zigarettenstummel, kalte Grillkohle, Staubsaugerbeutel.',
      da: 'Alt, der ikke passer i en anden type: pizzabakker, bleer, vådservietter, chipsposer, gavepapir, korkpropper, cigaretskodder, kold grillkul, støvsugerposer.',
      es: 'Todo lo que no encaja en otro tipo: cajas de pizza, pañales, toallitas húmedas, bolsas de patatas fritas, papel de regalo, corchos, colillas, carbón de barbacoa frío, bolsas de aspiradora.',
    },
    how: { en: 'Any plastic bag', de: 'Beliebige Plastiktüte', da: 'En hvilken som helst plastikpose', es: 'Cualquier bolsa de plástico' }, howIcon: 'shopping-bag',
    dest: 'greenBin',
  },
  {
    key: 'plastic', signs: ['10.jpg', '11.jpg'], color: '#8e2483',
    name: { en: 'Plastic & cartons', de: 'Kunststoff & Kartons', da: 'Plast & kartoner', es: 'Plástico y briks' }, dk: 'Plast · Mad- & drikkekartoner',
    yes: {
      en: 'Plastic bottles, tubs, trays and bags, shampoo bottles, hard plastic beach toys, milk and juice cartons. Empty them; a quick rinse is enough.',
      de: 'Plastikflaschen, Becher, Schalen und Tüten, Shampooflaschen, Strandspielzeug aus Hartplastik, Milch- und Saftkartons. Leeren, kurz ausspülen genügt.',
      da: 'Plastflasker, bægre, bakker og poser, shampooflasker, strandlegetøj af hård plast, mælke- og juicekartoner. Tøm dem, en hurtig skylning er nok.',
      es: 'Botellas, tarrinas, bandejas y bolsas de plástico, botes de champú, juguetes de playa de plástico duro, briks de leche y zumo. Vacíalos; basta con un enjuague rápido.',
    },
    no: {
      en: 'styrofoam and inflatables (recycling centre).',
      de: 'Styropor und Aufblasbares (Recyclinghof).',
      da: 'flamingo og oppusteligt legetøj (genbrugspladsen).',
      es: 'porexpán e hinchables (punto limpio).',
    },
    how: SORT, howIcon: 'archive',
    dest: 'station',
  },
  {
    key: 'paper', signs: ['14.jpg', '15.jpg'], color: '#0f7cc0',
    name: { en: 'Paper & cardboard', de: 'Papier & Pappe', da: 'Papir & pap', es: 'Papel y cartón' }, dk: 'Papir · Pap',
    yes: {
      en: 'Newspapers, magazines, receipts, envelopes, egg cartons, small cardboard boxes (flattened).',
      de: 'Zeitungen, Zeitschriften, Kassenbons, Umschläge, Eierkartons, kleine Kartons (flach gefaltet).',
      da: 'Aviser, blade, kvitteringer, kuverter, æggebakker, små papkasser (foldet sammen).',
      es: 'Periódicos, revistas, tiques, sobres, hueveras de cartón, cajas de cartón pequeñas (plegadas).',
    },
    no: {
      en: 'pizza boxes, gift wrap and greasy paper (residual waste).',
      de: 'Pizzakartons, Geschenkpapier und fettiges Papier (Restmüll).',
      da: 'pizzabakker, gavepapir og fedtet papir (restaffald).',
      es: 'cajas de pizza, papel de regalo y papel con grasa (resto).',
    },
    how: SORT, howIcon: 'archive',
    dest: 'station',
  },
  {
    key: 'glass', signs: ['18.jpg', '19.jpg'], color: '#1e8f78',
    name: { en: 'Glass & metal', de: 'Glas & Metall', da: 'Glas & metal', es: 'Vidrio y metal' }, dk: 'Glas · Metal',
    yes: {
      en: 'Bottles without deposit, jars, drinking glasses and broken glass, tin cans and cans without deposit, lids, clean aluminium foil and trays, tea light cups, empty disposable barbecues.',
      de: 'Flaschen ohne Pfand, Gläser, Trinkgläser und Scherben, Konservendosen und Dosen ohne Pfand, Deckel, saubere Alufolie und -schalen, Teelichthüllen, leere Einweggrills.',
      da: 'Flasker uden pant, syltetøjsglas, drikkeglas og glasskår, konservesdåser og dåser uden pant, låg, rent sølvpapir og alubakker, fyrfadslyskopper, tomme engangsgrill.',
      es: 'Botellas sin depósito, tarros, vasos y vidrio roto, latas de conserva y latas sin depósito, tapas, papel y bandejas de aluminio limpios, cápsulas de velas de té, barbacoas desechables vacías.',
    },
    no: {
      en: 'porcelain and ceramics (recycling centre).',
      de: 'Porzellan und Keramik (Recyclinghof).',
      da: 'porcelæn og keramik (genbrugspladsen).',
      es: 'porcelana y cerámica (punto limpio).',
    },
    how: SORT, howIcon: 'archive',
    dest: 'station',
  },
  {
    key: 'pant', signs: ['22.jpg'], color: '#6c9a2c',
    name: { en: 'Bottles & cans with deposit', de: 'Flaschen & Dosen mit Pfand', da: 'Flasker & dåser med pant', es: 'Botellas y latas con depósito' }, dk: 'Pant',
    yes: {
      en: 'Cans and bottles with the pant logo: beer, soft drinks, water, juice. You get the deposit back.',
      de: 'Dosen und Flaschen mit dem Pant-Logo: Bier, Limonade, Wasser, Saft. Sie bekommen das Pfand zurück.',
      da: 'Dåser og flasker med pantmærket: øl, sodavand, vand, juice. Du får panten igen.',
      es: 'Latas y botellas con el logo de pant: cerveza, refrescos, agua, zumo. Te devuelven el depósito.',
    },
    how: { en: 'Keep them aside', de: 'Beiseitestellen', da: 'Stil dem til side', es: 'Guárdalas aparte' }, howIcon: 'package',
    dest: 'store',
  },
  {
    key: 'special', signs: [], icon: 'battery-low', color: '#7c3aed',
    name: { en: 'Batteries, electronics & bulky items', de: 'Batterien, Elektronik & Sperriges', da: 'Batterier, elektronik & storskrald', es: 'Pilas, electrónica y objetos voluminosos' }, dk: 'Genbrugsplads',
    yes: {
      en: 'Batteries, anything with a plug or battery, light bulbs, porcelain, styrofoam, inflatables, and large items like a broken parasol. Never in the bins at the house.',
      de: 'Batterien, alles mit Stecker oder Akku, Glühbirnen, Porzellan, Styropor, Aufblasbares und Großes wie ein kaputter Sonnenschirm. Nie in die Tonnen am Haus.',
      da: 'Batterier, alt med stik eller batteri, elpærer, porcelæn, flamingo, oppusteligt legetøj og store ting som en ødelagt parasol. Aldrig i skraldespandene ved huset.',
      es: 'Pilas, todo lo que tenga enchufe o batería, bombillas, porcelana, porexpán, hinchables y objetos grandes como una sombrilla rota. Nunca en los cubos de la casa.',
    },
    how: { en: 'Take it home, or', de: 'Mit nach Hause nehmen oder', da: 'Tag det med hjem, eller', es: 'Llévatelo a casa o' }, howIcon: 'car', either: true,
    dest: 'centre',
  },
];

/** The item search. Checked against Nordfyns Kommune's sorting guide (December 2026). */
export const items: Item[] = [
  { card: 'residual', name: { en: "Pizza box", de: "Pizzakarton", da: "Pizzabakke", es: "Caja de pizza" }, note: { en: "Even when clean", de: "Auch wenn er sauber ist", da: "Også når den er ren", es: "Aunque esté limpia" }, also: { de: ["Pizzaschachtel"], da: ["pizzaæske"], es: ["caja de cartón de pizza"] } },
  { card: 'food', name: { en: "Coffee grounds and filters", de: "Kaffeesatz und Filter", da: "Kaffegrums og filtre", es: "Posos y filtros de café" }, also: { en: ["coffee filter"], de: ["Kaffeefilter"], da: ["kaffefilter"], es: ["filtro de café"] } },
  { card: 'food', name: { en: "Tea bags", de: "Teebeutel", da: "Teposer", es: "Bolsitas de té" }, also: { da: ["tebreve"], es: ["infusión"] } },
  { card: 'glass', sign: '19.jpg', name: { en: "Coffee capsules, aluminium", de: "Kaffeekapseln aus Aluminium", da: "Kaffekapsler af aluminium", es: "Cápsulas de café de aluminio" }, note: { en: "Only when empty. Full ones: residual waste", de: "Nur wenn leer. Volle: Restmüll", da: "Kun når de er tomme. Fyldte: restaffald", es: "Solo si están vacías. Llenas: resto" }, also: { en: ["nespresso", "pods"], de: ["Kapseln"], da: ["kapsler"], es: ["nespresso", "cápsulas"] } },
  { card: 'residual', name: { en: "Coffee capsules, plastic", de: "Kaffeekapseln aus Kunststoff", da: "Kaffekapsler af plast", es: "Cápsulas de café de plástico" }, also: { en: ["pods"], de: ["Kapseln"], da: ["kapsler"], es: ["cápsulas"] } },
  { card: 'food', name: { en: "Eggshells", de: "Eierschalen", da: "Æggeskaller", es: "Cáscaras de huevo" }, also: { en: ["egg shells"], es: ["huevo"] } },
  { card: 'food', name: { en: "Bones", de: "Knochen", da: "Ben og knogler", es: "Huesos" } },
  { card: 'food', name: { en: "Fish and shrimp shells", de: "Fisch- und Krabbenschalen", da: "Fisk og rejeskaller", es: "Pescado y cáscaras de gamba" }, also: { en: ["prawn", "shellfish"], de: ["Garnelen", "Krabben"], da: ["skaldyr"], es: ["gambas", "marisco"] } },
  { card: 'residual', name: { en: "Mussel shells", de: "Muschelschalen", da: "Muslingeskaller", es: "Conchas de mejillón" }, also: { en: ["mussels", "oysters"], de: ["Muscheln"], da: ["muslinger", "østers"], es: ["mejillones", "ostras"] } },
  { card: 'food', name: { en: "Fruit and vegetable peel", de: "Obst- und Gemüseschalen", da: "Frugt- og grøntskræller", es: "Peladuras de fruta y verdura" }, also: { en: ["peelings", "banana"], de: ["Schalen", "Bananenschale"], da: ["skræller", "bananskræl"], es: ["mondas", "piel de plátano"] } },
  { card: 'food', name: { en: "Bread", de: "Brot", da: "Brød", es: "Pan" } },
  { card: 'food', name: { en: "Leftovers", de: "Essensreste", da: "Madrester", es: "Restos de comida" }, note: { en: "Also meat, sauce, pasta, rice and dairy", de: "Auch Fleisch, Soße, Nudeln, Reis und Milchprodukte", da: "Også kød, sovs, pasta, ris og mejeriprodukter", es: "También carne, salsa, pasta, arroz y lácteos" }, also: { en: ["food scraps"], es: ["sobras"] } },
  { card: 'food', name: { en: "Kitchen roll", de: "Küchenpapier", da: "Køkkenrulle", es: "Papel de cocina" }, note: { en: "With food or grease on it. Otherwise: residual waste", de: "Mit Essensresten oder Fett. Sonst: Restmüll", da: "Med mad eller fedt på. Ellers: restaffald", es: "Con restos de comida o grasa. Si no: resto" }, also: { en: ["paper towel"], de: ["Küchenrolle"], es: ["rollo de cocina"] } },
  { card: 'food', name: { en: "Napkins", de: "Servietten", da: "Servietter", es: "Servilletas" }, note: { en: "With food or grease on them. Otherwise: residual waste", de: "Mit Essensresten oder Fett. Sonst: Restmüll", da: "Med mad eller fedt på. Ellers: restaffald", es: "Con restos de comida o grasa. Si no: resto" }, also: { en: ["serviettes"], es: ["servilletas de papel"] } },
  { card: 'residual', name: { en: "Nappies", de: "Windeln", da: "Bleer", es: "Pañales" }, also: { en: ["diapers"], es: ["dodotis"] } },
  { card: 'residual', name: { en: "Wet wipes", de: "Feuchttücher", da: "Vådservietter", es: "Toallitas húmedas" }, note: { en: "Never flush them", de: "Nie in die Toilette", da: "Aldrig i toilettet", es: "Nunca al váter" }, also: { en: ["baby wipes"], es: ["toallitas de bebé"] } },
  { card: 'residual', name: { en: "Cotton pads and buds", de: "Wattepads und Wattestäbchen", da: "Vat og vatpinde", es: "Discos de algodón y bastoncillos" }, also: { en: ["q-tips"], es: ["algodón"] } },
  { card: 'plastic', name: { en: "Sunscreen bottle", de: "Sonnencremeflasche", da: "Solcremeflaske", es: "Bote de crema solar" }, note: { en: "When empty. With sunscreen left: recycling centre in Otterup", de: "Wenn leer. Mit Resten: Recyclinghof Otterup", da: "Når den er tom. Med rester: genbrugspladsen i Otterup", es: "Si está vacío. Con restos: punto limpio de Otterup" }, also: { en: ["sun cream", "suncream"], de: ["Sonnenschutz"], da: ["solcreme"], es: ["protector solar", "crema solar"] } },
  { card: 'plastic', name: { en: "Shampoo bottle", de: "Shampooflasche", da: "Shampooflaske", es: "Bote de champú" }, also: { en: ["shower gel", "conditioner"], de: ["Duschgel"], da: ["showergel", "balsam"], es: ["gel de ducha", "acondicionador"] } },
  { card: 'residual', name: { en: "Crisp bag", de: "Chipstüte", da: "Chipspose", es: "Bolsa de patatas fritas" }, also: { en: ["chips bag", "snack bag"], es: ["bolsa de snacks", "patatas de bolsa"] } },
  { card: 'plastic', name: { en: "Cling film", de: "Frischhaltefolie", da: "Husholdningsfilm", es: "Film transparente" }, note: { en: "If clean. With food on it: residual waste", de: "Wenn sauber. Mit Essensresten: Restmüll", da: "Hvis den er ren. Med mad på: restaffald", es: "Si está limpio. Con restos de comida: resto" }, also: { en: ["plastic wrap", "plastic film"], de: ["Folie"], da: ["plastfolie"], es: ["papel film", "plástico de cocina"] } },
  { card: 'plastic', name: { en: "Yoghurt pot", de: "Joghurtbecher", da: "Yoghurtbæger", es: "Tarrina de yogur" }, note: { en: "Scrape it clean", de: "Auskratzen", da: "Skrab det rent", es: "Ráspala bien" }, also: { en: ["yogurt"], es: ["yogur"] } },
  { card: 'plastic', sign: '11.jpg', name: { en: "Milk and juice cartons", de: "Milch- und Saftkartons", da: "Mælke- og juicekartoner", es: "Briks de leche y zumo" }, note: { en: "Empty them; the cap can stay on", de: "Leeren, der Deckel kann dranbleiben", da: "Tøm dem, låget må blive på", es: "Vacíalos; el tapón puede quedarse puesto" }, also: { en: ["tetra pak"], de: ["Tetrapak"], da: ["mælkekarton"], es: ["tetra brik", "cartón de leche"] } },
  { card: 'plastic', name: { en: "Plastic bags", de: "Plastiktüten", da: "Plastikposer", es: "Bolsas de plástico" }, also: { en: ["carrier bag"], de: ["Tüten"], da: ["bæreposer"], es: ["bolsa de la compra"] } },
  { card: 'glass', sign: '19.jpg', name: { en: "Tin cans", de: "Konservendosen", da: "Konservesdåser", es: "Latas de conserva" }, note: { en: "Empty and rinse", de: "Leeren und ausspülen", da: "Tøm og skyl", es: "Vacíalas y enjuágalas" }, also: { en: ["tins"], de: ["Dosen"], da: ["dåser"], es: ["latas"] } },
  { card: 'glass', sign: '19.jpg', name: { en: "Aluminium foil and trays", de: "Alufolie und -schalen", da: "Sølvpapir og alubakker", es: "Papel y bandejas de aluminio" }, note: { en: "If clean. Very dirty: residual waste", de: "Wenn sauber. Stark verschmutzt: Restmüll", da: "Hvis det er rent. Meget beskidt: restaffald", es: "Si están limpios. Muy sucios: resto" }, also: { en: ["tin foil", "foil"], de: ["Aluschalen"], da: ["alufolie", "folie"], es: ["papel de plata", "papel albal"] } },
  { card: 'glass', sign: '19.jpg', name: { en: "Disposable barbecue", de: "Einweggrill", da: "Engangsgrill", es: "Barbacoa desechable" }, note: { en: "Cold and emptied of charcoal", de: "Kalt und ohne Holzkohle", da: "Kold og uden kul", es: "Fría y sin carbón" }, also: { en: ["bbq", "grill"], da: ["grill"], es: ["barbacoa", "parrilla"] } },
  { card: 'residual', name: { en: "Barbecue charcoal and ash", de: "Grillkohle und Asche", da: "Grillkul og aske", es: "Carbón y ceniza de barbacoa" }, note: { en: "Completely cold, in a closed bag", de: "Vollständig kalt, in einem geschlossenen Beutel", da: "Helt kold, i en lukket pose", es: "Completamente fríos, en una bolsa cerrada" }, also: { en: ["bbq", "coal"], de: ["Kohle"], da: ["kul"], es: ["barbacoa", "carbón"] } },
  { card: 'glass', name: { en: "Glass jars", de: "Gläser", da: "Syltetøjsglas", es: "Tarros de cristal" }, note: { en: "Lid off: metal lid in metal, plastic lid in plastic", de: "Deckel ab: Metalldeckel zu Metall, Plastikdeckel zu Kunststoff", da: "Låget af: metallåg i metal, plastlåg i plast", es: "Sin la tapa: la tapa de metal va con el metal y la de plástico con el plástico" }, also: { en: ["jam jar"], de: ["Marmeladenglas"], da: ["glas"], es: ["tarro de mermelada"] } },
  { card: 'glass', name: { en: "Wine and spirits bottles", de: "Wein- und Spirituosenflaschen", da: "Vin- og spiritusflasker", es: "Botellas de vino y licores" }, note: { en: "No deposit on these", de: "Darauf gibt es kein Pfand", da: "Der er ikke pant på dem", es: "Estas no tienen depósito" }, also: { en: ["bottle"], de: ["Flaschen"], da: ["flasker"], es: ["botella"] } },
  { card: 'glass', name: { en: "Drinking glasses and broken glass", de: "Trinkgläser und Glasscherben", da: "Drikkeglas og glasskår", es: "Vasos y vidrio roto" }, also: { en: ["broken glass"], de: ["Scherben"], da: ["skår"], es: ["cristales rotos"] } },
  { card: 'pant', name: { en: "Cans with deposit", de: "Dosen mit Pfand", da: "Dåser med pant", es: "Latas con depósito" }, note: { en: "Beer, soft drinks", de: "Bier, Limonade", da: "Øl, sodavand", es: "Cerveza, refrescos" }, also: { en: ["beer can", "soda can", "coke"], de: ["Bierdose", "Getränkedose"], da: ["øldåse", "sodavandsdåse"], es: ["lata de cerveza", "lata de refresco", "coca-cola"] } },
  { card: 'pant', name: { en: "Plastic and glass bottles with deposit", de: "Plastik- und Glasflaschen mit Pfand", da: "Plast- og glasflasker med pant", es: "Botellas de plástico y vidrio con depósito" }, note: { en: "Water, soft drinks, beer", de: "Wasser, Limonade, Bier", da: "Vand, sodavand, øl", es: "Agua, refrescos, cerveza" }, also: { en: ["water bottle", "beer bottle"], de: ["Wasserflasche", "Bierflasche"], da: ["vandflaske", "ølflaske"], es: ["botella de agua", "botella de cerveza"] } },
  { card: 'special', name: { en: "Porcelain and ceramics", de: "Porzellan und Keramik", da: "Porcelæn og keramik", es: "Porcelana y cerámica" }, also: { en: ["plate", "mug", "cup"], de: ["Teller", "Tasse"], da: ["tallerken", "krus"], es: ["plato", "taza", "tazón"] } },
  { card: 'special', name: { en: "Light bulbs", de: "Glühbirnen", da: "Elpærer", es: "Bombillas" }, also: { en: ["lightbulb", "led"], de: ["Leuchtmittel", "Lampe"], da: ["pærer"], es: ["bombilla", "led"] } },
  { card: 'special', name: { en: "Batteries", de: "Batterien", da: "Batterier", es: "Pilas" }, also: { es: ["baterías"] } },
  { card: 'special', name: { en: "Small electronics", de: "Kleine Elektrogeräte", da: "Småt elektronik", es: "Pequeños aparatos electrónicos" }, note: { en: "Chargers, phones, toys with lights or sound", de: "Ladegeräte, Handys, Spielzeug mit Licht oder Ton", da: "Opladere, telefoner, legetøj med lys eller lyd", es: "Cargadores, móviles, juguetes con luces o sonido" }, also: { en: ["charger", "cable", "phone"], de: ["Ladegerät", "Kabel", "Handy"], da: ["oplader", "ledning", "telefon"], es: ["cargador", "cable", "móvil"] } },
  { card: 'paper', name: { en: "Newspapers and magazines", de: "Zeitungen und Zeitschriften", da: "Aviser og blade", es: "Periódicos y revistas" }, also: { en: ["flyers"], de: ["Prospekte"], da: ["reklamer", "ugeblade"], es: ["folletos", "publicidad"] } },
  { card: 'paper', name: { en: "Receipts", de: "Kassenbons", da: "Kvitteringer", es: "Tiques" }, also: { en: ["till receipt"], de: ["Quittung"], da: ["bon"], es: ["ticket de compra", "recibo"] } },
  { card: 'paper', sign: '15.jpg', name: { en: "Cardboard boxes", de: "Kartons", da: "Papkasser", es: "Cajas de cartón" }, note: { en: "Flattened. Large boxes: recycling centre in Otterup", de: "Flach gefaltet. Große Kartons: Recyclinghof Otterup", da: "Foldet sammen. Store kasser: genbrugspladsen i Otterup", es: "Plegadas. Cajas grandes: punto limpio de Otterup" }, also: { en: ["cardboard"], de: ["Pappe", "Schachtel"], da: ["pap"], es: ["cartón", "caja"] } },
  { card: 'paper', name: { en: "Egg cartons", de: "Eierkartons", da: "Æggebakker", es: "Hueveras de cartón" }, note: { en: "Plastic egg boxes: plastic", de: "Eierschachteln aus Plastik: Kunststoff", da: "Æggebakker af plast: plast", es: "Hueveras de plástico: plástico" }, also: { en: ["egg box"], es: ["huevera"] } },
  { card: 'special', name: { en: "Styrofoam", de: "Styropor", da: "Flamingo", es: "Porexpán" }, also: { en: ["polystyrene", "foam"], da: ["polystyren"], es: ["poliestireno", "corcho blanco"] } },
  { card: 'plastic', name: { en: "Hard plastic beach toys", de: "Strandspielzeug aus Hartplastik", da: "Strandlegetøj af hård plast", es: "Juguetes de playa de plástico duro" }, note: { en: "Buckets, spades. With lights or sound: small electronics", de: "Eimer, Schaufeln. Mit Licht oder Ton: Elektrogeräte", da: "Spande, skovle. Med lys eller lyd: elektronik", es: "Cubos, palas. Con luces o sonido: pequeños aparatos electrónicos" }, also: { en: ["bucket", "spade", "toys"], de: ["Eimer", "Schaufel", "Spielzeug"], da: ["spand", "skovl", "legetøj"], es: ["cubo", "pala", "juguetes"] } },
  { card: 'special', name: { en: "Inflatables", de: "Aufblasbares", da: "Oppusteligt legetøj", es: "Hinchables" }, note: { en: "Beach balls, swim rings, air mattresses", de: "Wasserbälle, Schwimmringe, Luftmatratzen", da: "Badebolde, badedyr, luftmadrasser", es: "Pelotas de playa, flotadores, colchonetas" }, also: { en: ["beach ball", "air mattress", "lilo", "pool float"], de: ["Wasserball", "Luftmatratze", "Schwimmring"], da: ["badebold", "badedyr", "luftmadras"], es: ["pelota de playa", "colchoneta", "flotador", "manguitos"] } },
  { card: 'special', name: { en: "Broken parasol or beach chair", de: "Kaputter Sonnenschirm oder Strandstuhl", da: "Ødelagt parasol eller strandstol", es: "Sombrilla o silla de playa rota" }, also: { en: ["umbrella", "chair"], de: ["Schirm", "Stuhl"], da: ["klapstol", "stol"], es: ["parasol", "tumbona"] } },
  { card: 'residual', name: { en: "Vacuum cleaner bag", de: "Staubsaugerbeutel", da: "Støvsugerpose", es: "Bolsa de aspiradora" }, also: { en: ["hoover"], es: ["aspiradora"] } },
  { card: 'residual', name: { en: "Cat litter", de: "Katzenstreu", da: "Kattegrus", es: "Arena para gatos" } },
  { card: 'residual', name: { en: "Cigarette butts", de: "Zigarettenstummel", da: "Cigaretskodder", es: "Colillas" }, note: { en: "Fully put out", de: "Vollständig ausgedrückt", da: "Helt slukkede", es: "Bien apagadas" }, also: { en: ["cigarettes"], de: ["Kippen"], da: ["skod"], es: ["cigarrillos"] } },
  { card: 'residual', name: { en: "Candles", de: "Kerzen", da: "Stearinlys", es: "Velas" }, note: { en: "The empty aluminium cup of a tea light goes in metal", de: "Die leere Aluhülle eines Teelichts gehört zu Metall", da: "Den tomme alukop fra et fyrfadslys skal i metal", es: "La cápsula de aluminio vacía de una vela de té va con el metal" }, also: { en: ["tea light", "tealight"], de: ["Teelicht"], da: ["fyrfadslys"], es: ["vela de té", "vela de calentador"] } },
  { card: 'residual', name: { en: "Corks", de: "Korken", da: "Korkpropper", es: "Corchos" }, also: { da: ["propper"], es: ["tapones de corcho"] } },
  { card: 'residual', name: { en: "Gift wrap", de: "Geschenkpapier", da: "Gavepapir", es: "Papel de regalo" }, also: { en: ["wrapping paper"], es: ["papel de envolver"] } },
  { card: 'plastic', name: { en: "Disposable plastic cutlery and plates", de: "Einweggeschirr aus Plastik", da: "Engangsservice af plast", es: "Cubiertos y platos de plástico desechables" }, note: { en: "If clean. With food on it: residual waste", de: "Wenn sauber. Mit Essensresten: Restmüll", da: "Hvis det er rent. Med mad på: restaffald", es: "Si están limpios. Con restos de comida: resto" }, also: { en: ["plastic forks", "paper plates"], de: ["Plastikbesteck"], da: ["plastikbestik"], es: ["tenedores de plástico", "platos de papel"] } },
  { card: 'residual', name: { en: "Paper cups", de: "Pappbecher", da: "Papkrus", es: "Vasos de papel" }, note: { en: "Coffee cups to go, too", de: "Auch Coffee-to-go-Becher", da: "Også kaffe-to-go-krus", es: "También los vasos de café para llevar" }, also: { en: ["coffee cup"], es: ["vaso de café"] } },
];
