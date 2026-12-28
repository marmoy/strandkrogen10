// Trash sorting at Strandkrogen 10, in all three languages. The trash page (TrashGuide) is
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

const SORT: Text = { en: 'Sorting station', de: 'Sortierstation', da: 'Sorteringsstation' };

export const cards: Card[] = [
  {
    key: 'food', signs: ['06.jpg'], color: '#1f9e4a',
    name: { en: 'Food waste', de: 'Lebensmittelabfälle', da: 'Madaffald' }, dk: 'Madaffald',
    yes: {
      en: 'Leftovers, peel, bread, coffee grounds and filters, tea bags, eggshells, bones, shrimp shells, greasy kitchen roll.',
      de: 'Essensreste, Schalen, Brot, Kaffeesatz und -filter, Teebeutel, Eierschalen, Knochen, Krabbenschalen, fettiges Küchenpapier.',
      da: 'Madrester, skræller, brød, kaffegrums og -filtre, teposer, æggeskaller, ben, rejeskaller, fedtet køkkenrulle.',
    },
    no: {
      en: 'packaging, nappies, cat litter, mussel shells.',
      de: 'Verpackungen, Windeln, Katzenstreu, Muschelschalen.',
      da: 'emballage, bleer, kattegrus, muslingeskaller.',
    },
    how: { en: 'Green bag only', de: 'Nur grüner Beutel', da: 'Kun grøn pose' }, howIcon: 'shopping-bag',
    dest: 'darkBin',
  },
  {
    key: 'residual', signs: ['02.jpg'], color: '#222a30',
    name: { en: 'Residual waste', de: 'Restmüll', da: 'Restaffald' }, dk: 'Restaffald',
    yes: {
      en: 'Everything that doesn’t fit another type: pizza boxes, nappies, wet wipes, crisp bags, gift wrap, corks, cigarette butts, cold barbecue charcoal, vacuum cleaner bags.',
      de: 'Alles, was in keine andere Sorte passt: Pizzakartons, Windeln, Feuchttücher, Chipstüten, Geschenkpapier, Korken, Zigarettenstummel, kalte Grillkohle, Staubsaugerbeutel.',
      da: 'Alt, der ikke passer i en anden type: pizzabakker, bleer, vådservietter, chipsposer, gavepapir, korkpropper, cigaretskodder, kold grillkul, støvsugerposer.',
    },
    how: { en: 'Any plastic bag', de: 'Beliebige Plastiktüte', da: 'En hvilken som helst plastikpose' }, howIcon: 'shopping-bag',
    dest: 'greenBin',
  },
  {
    key: 'plastic', signs: ['10.jpg', '11.jpg'], color: '#8e2483',
    name: { en: 'Plastic & cartons', de: 'Kunststoff & Kartons', da: 'Plast & kartoner' }, dk: 'Plast · Mad- & drikkekartoner',
    yes: {
      en: 'Plastic bottles, tubs, trays and bags, shampoo bottles, hard plastic beach toys, milk and juice cartons. Empty them; a quick rinse is enough.',
      de: 'Plastikflaschen, Becher, Schalen und Tüten, Shampooflaschen, Strandspielzeug aus Hartplastik, Milch- und Saftkartons. Leeren, kurz ausspülen genügt.',
      da: 'Plastflasker, bægre, bakker og poser, shampooflasker, strandlegetøj af hård plast, mælke- og juicekartoner. Tøm dem, en hurtig skylning er nok.',
    },
    no: {
      en: 'styrofoam and inflatables (recycling centre).',
      de: 'Styropor und Aufblasbares (Recyclinghof).',
      da: 'flamingo og oppusteligt legetøj (genbrugspladsen).',
    },
    how: SORT, howIcon: 'archive',
    dest: 'station',
  },
  {
    key: 'paper', signs: ['14.jpg', '15.jpg'], color: '#0f7cc0',
    name: { en: 'Paper & cardboard', de: 'Papier & Pappe', da: 'Papir & pap' }, dk: 'Papir · Pap',
    yes: {
      en: 'Newspapers, magazines, receipts, envelopes, egg cartons, small cardboard boxes (flattened).',
      de: 'Zeitungen, Zeitschriften, Kassenbons, Umschläge, Eierkartons, kleine Kartons (flach gefaltet).',
      da: 'Aviser, blade, kvitteringer, kuverter, æggebakker, små papkasser (foldet sammen).',
    },
    no: {
      en: 'pizza boxes, gift wrap and greasy paper (residual waste).',
      de: 'Pizzakartons, Geschenkpapier und fettiges Papier (Restmüll).',
      da: 'pizzabakker, gavepapir og fedtet papir (restaffald).',
    },
    how: SORT, howIcon: 'archive',
    dest: 'station',
  },
  {
    key: 'glass', signs: ['18.jpg', '19.jpg'], color: '#1e8f78',
    name: { en: 'Glass & metal', de: 'Glas & Metall', da: 'Glas & metal' }, dk: 'Glas · Metal',
    yes: {
      en: 'Bottles without deposit, jars, drinking glasses and broken glass, tin cans and cans without deposit, lids, clean aluminium foil and trays, tea light cups, empty disposable barbecues.',
      de: 'Flaschen ohne Pfand, Gläser, Trinkgläser und Scherben, Konservendosen und Dosen ohne Pfand, Deckel, saubere Alufolie und -schalen, Teelichthüllen, leere Einweggrills.',
      da: 'Flasker uden pant, syltetøjsglas, drikkeglas og glasskår, konservesdåser og dåser uden pant, låg, rent sølvpapir og alubakker, fyrfadslyskopper, tomme engangsgrill.',
    },
    no: {
      en: 'porcelain and ceramics (recycling centre).',
      de: 'Porzellan und Keramik (Recyclinghof).',
      da: 'porcelæn og keramik (genbrugspladsen).',
    },
    how: SORT, howIcon: 'archive',
    dest: 'station',
  },
  {
    key: 'pant', signs: ['22.jpg'], color: '#6c9a2c',
    name: { en: 'Bottles & cans with deposit', de: 'Flaschen & Dosen mit Pfand', da: 'Flasker & dåser med pant' }, dk: 'Pant',
    yes: {
      en: 'Cans and bottles with the pant logo: beer, soft drinks, water, juice. You get the deposit back.',
      de: 'Dosen und Flaschen mit dem Pant-Logo: Bier, Limonade, Wasser, Saft. Sie bekommen das Pfand zurück.',
      da: 'Dåser og flasker med pantmærket: øl, sodavand, vand, juice. Du får panten igen.',
    },
    how: { en: 'Keep them aside', de: 'Beiseitestellen', da: 'Stil dem til side' }, howIcon: 'package',
    dest: 'store',
  },
  {
    key: 'special', signs: [], icon: 'battery-low', color: '#7c3aed',
    name: { en: 'Batteries, electronics & bulky items', de: 'Batterien, Elektronik & Sperriges', da: 'Batterier, elektronik & storskrald' }, dk: 'Genbrugsplads',
    yes: {
      en: 'Batteries, anything with a plug or battery, light bulbs, porcelain, styrofoam, inflatables, and large items like a broken parasol. Never in the bins at the house.',
      de: 'Batterien, alles mit Stecker oder Akku, Glühbirnen, Porzellan, Styropor, Aufblasbares und Großes wie ein kaputter Sonnenschirm. Nie in die Tonnen am Haus.',
      da: 'Batterier, alt med stik eller batteri, elpærer, porcelæn, flamingo, oppusteligt legetøj og store ting som en ødelagt parasol. Aldrig i skraldespandene ved huset.',
    },
    how: { en: 'Take it home, or', de: 'Mit nach Hause nehmen oder', da: 'Tag det med hjem, eller' }, howIcon: 'car', either: true,
    dest: 'centre',
  },
];

/** The item search. Checked against Nordfyns Kommune's sorting guide (December 2026). */
export const items: Item[] = [
  { card: 'residual', name: { en: "Pizza box", de: "Pizzakarton", da: "Pizzabakke" }, note: { en: "Even when clean", de: "Auch wenn er sauber ist", da: "Også når den er ren" }, also: { de: ["Pizzaschachtel"], da: ["pizzaæske"] } },
  { card: 'food', name: { en: "Coffee grounds and filters", de: "Kaffeesatz und Filter", da: "Kaffegrums og filtre" }, also: { en: ["coffee filter"], de: ["Kaffeefilter"], da: ["kaffefilter"] } },
  { card: 'food', name: { en: "Tea bags", de: "Teebeutel", da: "Teposer" }, also: { da: ["tebreve"] } },
  { card: 'glass', sign: '19.jpg', name: { en: "Coffee capsules, aluminium", de: "Kaffeekapseln aus Aluminium", da: "Kaffekapsler af aluminium" }, note: { en: "Only when empty. Full ones: residual waste", de: "Nur wenn leer. Volle: Restmüll", da: "Kun når de er tomme. Fyldte: restaffald" }, also: { en: ["nespresso", "pods"], de: ["Kapseln"], da: ["kapsler"] } },
  { card: 'residual', name: { en: "Coffee capsules, plastic", de: "Kaffeekapseln aus Kunststoff", da: "Kaffekapsler af plast" }, also: { en: ["pods"], de: ["Kapseln"], da: ["kapsler"] } },
  { card: 'food', name: { en: "Eggshells", de: "Eierschalen", da: "Æggeskaller" }, also: { en: ["egg shells"] } },
  { card: 'food', name: { en: "Bones", de: "Knochen", da: "Ben og knogler" } },
  { card: 'food', name: { en: "Fish and shrimp shells", de: "Fisch- und Krabbenschalen", da: "Fisk og rejeskaller" }, also: { en: ["prawn", "shellfish"], de: ["Garnelen", "Krabben"], da: ["skaldyr"] } },
  { card: 'residual', name: { en: "Mussel shells", de: "Muschelschalen", da: "Muslingeskaller" }, also: { en: ["mussels", "oysters"], de: ["Muscheln"], da: ["muslinger", "østers"] } },
  { card: 'food', name: { en: "Fruit and vegetable peel", de: "Obst- und Gemüseschalen", da: "Frugt- og grøntskræller" }, also: { en: ["peelings", "banana"], de: ["Schalen", "Bananenschale"], da: ["skræller", "bananskræl"] } },
  { card: 'food', name: { en: "Bread", de: "Brot", da: "Brød" } },
  { card: 'food', name: { en: "Leftovers", de: "Essensreste", da: "Madrester" }, note: { en: "Also meat, sauce, pasta, rice and dairy", de: "Auch Fleisch, Soße, Nudeln, Reis und Milchprodukte", da: "Også kød, sovs, pasta, ris og mejeriprodukter" }, also: { en: ["food scraps"] } },
  { card: 'food', name: { en: "Kitchen roll", de: "Küchenpapier", da: "Køkkenrulle" }, note: { en: "With food or grease on it. Otherwise: residual waste", de: "Mit Essensresten oder Fett. Sonst: Restmüll", da: "Med mad eller fedt på. Ellers: restaffald" }, also: { en: ["paper towel"], de: ["Küchenrolle"] } },
  { card: 'food', name: { en: "Napkins", de: "Servietten", da: "Servietter" }, note: { en: "With food or grease on them. Otherwise: residual waste", de: "Mit Essensresten oder Fett. Sonst: Restmüll", da: "Med mad eller fedt på. Ellers: restaffald" }, also: { en: ["serviettes"] } },
  { card: 'residual', name: { en: "Nappies", de: "Windeln", da: "Bleer" }, also: { en: ["diapers"] } },
  { card: 'residual', name: { en: "Wet wipes", de: "Feuchttücher", da: "Vådservietter" }, note: { en: "Never flush them", de: "Nie in die Toilette", da: "Aldrig i toilettet" }, also: { en: ["baby wipes"] } },
  { card: 'residual', name: { en: "Cotton pads and buds", de: "Wattepads und Wattestäbchen", da: "Vat og vatpinde" }, also: { en: ["q-tips"] } },
  { card: 'plastic', name: { en: "Sunscreen bottle", de: "Sonnencremeflasche", da: "Solcremeflaske" }, note: { en: "When empty. With sunscreen left: recycling centre in Otterup", de: "Wenn leer. Mit Resten: Recyclinghof Otterup", da: "Når den er tom. Med rester: genbrugspladsen i Otterup" }, also: { en: ["sun cream", "suncream"], de: ["Sonnenschutz"], da: ["solcreme"] } },
  { card: 'plastic', name: { en: "Shampoo bottle", de: "Shampooflasche", da: "Shampooflaske" }, also: { en: ["shower gel", "conditioner"], de: ["Duschgel"], da: ["showergel", "balsam"] } },
  { card: 'residual', name: { en: "Crisp bag", de: "Chipstüte", da: "Chipspose" }, also: { en: ["chips bag", "snack bag"] } },
  { card: 'plastic', name: { en: "Cling film", de: "Frischhaltefolie", da: "Husholdningsfilm" }, note: { en: "If clean. With food on it: residual waste", de: "Wenn sauber. Mit Essensresten: Restmüll", da: "Hvis den er ren. Med mad på: restaffald" }, also: { en: ["plastic wrap", "plastic film"], de: ["Folie"], da: ["plastfolie"] } },
  { card: 'plastic', name: { en: "Yoghurt pot", de: "Joghurtbecher", da: "Yoghurtbæger" }, note: { en: "Scrape it clean", de: "Auskratzen", da: "Skrab det rent" }, also: { en: ["yogurt"] } },
  { card: 'plastic', sign: '11.jpg', name: { en: "Milk and juice cartons", de: "Milch- und Saftkartons", da: "Mælke- og juicekartoner" }, note: { en: "Empty them; the cap can stay on", de: "Leeren, der Deckel kann dranbleiben", da: "Tøm dem, låget må blive på" }, also: { en: ["tetra pak"], de: ["Tetrapak"], da: ["mælkekarton"] } },
  { card: 'plastic', name: { en: "Plastic bags", de: "Plastiktüten", da: "Plastikposer" }, also: { en: ["carrier bag"], de: ["Tüten"], da: ["bæreposer"] } },
  { card: 'glass', sign: '19.jpg', name: { en: "Tin cans", de: "Konservendosen", da: "Konservesdåser" }, note: { en: "Empty and rinse", de: "Leeren und ausspülen", da: "Tøm og skyl" }, also: { en: ["tins"], de: ["Dosen"], da: ["dåser"] } },
  { card: 'glass', sign: '19.jpg', name: { en: "Aluminium foil and trays", de: "Alufolie und -schalen", da: "Sølvpapir og alubakker" }, note: { en: "If clean. Very dirty: residual waste", de: "Wenn sauber. Stark verschmutzt: Restmüll", da: "Hvis det er rent. Meget beskidt: restaffald" }, also: { en: ["tin foil", "foil"], de: ["Aluschalen"], da: ["alufolie", "folie"] } },
  { card: 'glass', sign: '19.jpg', name: { en: "Disposable barbecue", de: "Einweggrill", da: "Engangsgrill" }, note: { en: "Cold and emptied of charcoal", de: "Kalt und ohne Holzkohle", da: "Kold og uden kul" }, also: { en: ["bbq", "grill"], da: ["grill"] } },
  { card: 'residual', name: { en: "Barbecue charcoal and ash", de: "Grillkohle und Asche", da: "Grillkul og aske" }, note: { en: "Completely cold, in a closed bag", de: "Vollständig kalt, in einem geschlossenen Beutel", da: "Helt kold, i en lukket pose" }, also: { en: ["bbq", "coal"], de: ["Kohle"], da: ["kul"] } },
  { card: 'glass', name: { en: "Glass jars", de: "Gläser", da: "Syltetøjsglas" }, note: { en: "Lid off: metal lid in metal, plastic lid in plastic", de: "Deckel ab: Metalldeckel zu Metall, Plastikdeckel zu Kunststoff", da: "Låget af: metallåg i metal, plastlåg i plast" }, also: { en: ["jam jar"], de: ["Marmeladenglas"], da: ["glas"] } },
  { card: 'glass', name: { en: "Wine and spirits bottles", de: "Wein- und Spirituosenflaschen", da: "Vin- og spiritusflasker" }, note: { en: "No deposit on these", de: "Darauf gibt es kein Pfand", da: "Der er ikke pant på dem" }, also: { en: ["bottle"], de: ["Flaschen"], da: ["flasker"] } },
  { card: 'glass', name: { en: "Drinking glasses and broken glass", de: "Trinkgläser und Glasscherben", da: "Drikkeglas og glasskår" }, also: { en: ["broken glass"], de: ["Scherben"], da: ["skår"] } },
  { card: 'pant', name: { en: "Cans with deposit", de: "Dosen mit Pfand", da: "Dåser med pant" }, note: { en: "Beer, soft drinks", de: "Bier, Limonade", da: "Øl, sodavand" }, also: { en: ["beer can", "soda can", "coke"], de: ["Bierdose", "Getränkedose"], da: ["øldåse", "sodavandsdåse"] } },
  { card: 'pant', name: { en: "Plastic and glass bottles with deposit", de: "Plastik- und Glasflaschen mit Pfand", da: "Plast- og glasflasker med pant" }, note: { en: "Water, soft drinks, beer", de: "Wasser, Limonade, Bier", da: "Vand, sodavand, øl" }, also: { en: ["water bottle", "beer bottle"], de: ["Wasserflasche", "Bierflasche"], da: ["vandflaske", "ølflaske"] } },
  { card: 'special', name: { en: "Porcelain and ceramics", de: "Porzellan und Keramik", da: "Porcelæn og keramik" }, also: { en: ["plate", "mug", "cup"], de: ["Teller", "Tasse"], da: ["tallerken", "krus"] } },
  { card: 'special', name: { en: "Light bulbs", de: "Glühbirnen", da: "Elpærer" }, also: { en: ["lightbulb", "led"], de: ["Leuchtmittel", "Lampe"], da: ["pærer"] } },
  { card: 'special', name: { en: "Batteries", de: "Batterien", da: "Batterier" } },
  { card: 'special', name: { en: "Small electronics", de: "Kleine Elektrogeräte", da: "Småt elektronik" }, note: { en: "Chargers, phones, toys with lights or sound", de: "Ladegeräte, Handys, Spielzeug mit Licht oder Ton", da: "Opladere, telefoner, legetøj med lys eller lyd" }, also: { en: ["charger", "cable", "phone"], de: ["Ladegerät", "Kabel", "Handy"], da: ["oplader", "ledning", "telefon"] } },
  { card: 'paper', name: { en: "Newspapers and magazines", de: "Zeitungen und Zeitschriften", da: "Aviser og blade" }, also: { en: ["flyers"], de: ["Prospekte"], da: ["reklamer", "ugeblade"] } },
  { card: 'paper', name: { en: "Receipts", de: "Kassenbons", da: "Kvitteringer" }, also: { en: ["till receipt"], de: ["Quittung"], da: ["bon"] } },
  { card: 'paper', sign: '15.jpg', name: { en: "Cardboard boxes", de: "Kartons", da: "Papkasser" }, note: { en: "Flattened. Large boxes: recycling centre in Otterup", de: "Flach gefaltet. Große Kartons: Recyclinghof Otterup", da: "Foldet sammen. Store kasser: genbrugspladsen i Otterup" }, also: { en: ["cardboard"], de: ["Pappe", "Schachtel"], da: ["pap"] } },
  { card: 'paper', name: { en: "Egg cartons", de: "Eierkartons", da: "Æggebakker" }, note: { en: "Plastic egg boxes: plastic", de: "Eierschachteln aus Plastik: Kunststoff", da: "Æggebakker af plast: plast" }, also: { en: ["egg box"] } },
  { card: 'special', name: { en: "Styrofoam", de: "Styropor", da: "Flamingo" }, also: { en: ["polystyrene", "foam"], da: ["polystyren"] } },
  { card: 'plastic', name: { en: "Hard plastic beach toys", de: "Strandspielzeug aus Hartplastik", da: "Strandlegetøj af hård plast" }, note: { en: "Buckets, spades. With lights or sound: small electronics", de: "Eimer, Schaufeln. Mit Licht oder Ton: Elektrogeräte", da: "Spande, skovle. Med lys eller lyd: elektronik" }, also: { en: ["bucket", "spade", "toys"], de: ["Eimer", "Schaufel", "Spielzeug"], da: ["spand", "skovl", "legetøj"] } },
  { card: 'special', name: { en: "Inflatables", de: "Aufblasbares", da: "Oppusteligt legetøj" }, note: { en: "Beach balls, swim rings, air mattresses", de: "Wasserbälle, Schwimmringe, Luftmatratzen", da: "Badebolde, badedyr, luftmadrasser" }, also: { en: ["beach ball", "air mattress", "lilo", "pool float"], de: ["Wasserball", "Luftmatratze", "Schwimmring"], da: ["badebold", "badedyr", "luftmadras"] } },
  { card: 'special', name: { en: "Broken parasol or beach chair", de: "Kaputter Sonnenschirm oder Strandstuhl", da: "Ødelagt parasol eller strandstol" }, also: { en: ["umbrella", "chair"], de: ["Schirm", "Stuhl"], da: ["klapstol", "stol"] } },
  { card: 'residual', name: { en: "Vacuum cleaner bag", de: "Staubsaugerbeutel", da: "Støvsugerpose" }, also: { en: ["hoover"] } },
  { card: 'residual', name: { en: "Cat litter", de: "Katzenstreu", da: "Kattegrus" } },
  { card: 'residual', name: { en: "Cigarette butts", de: "Zigarettenstummel", da: "Cigaretskodder" }, note: { en: "Fully put out", de: "Vollständig ausgedrückt", da: "Helt slukkede" }, also: { en: ["cigarettes"], de: ["Kippen"], da: ["skod"] } },
  { card: 'residual', name: { en: "Candles", de: "Kerzen", da: "Stearinlys" }, note: { en: "The empty aluminium cup of a tea light goes in metal", de: "Die leere Aluhülle eines Teelichts gehört zu Metall", da: "Den tomme alukop fra et fyrfadslys skal i metal" }, also: { en: ["tea light", "tealight"], de: ["Teelicht"], da: ["fyrfadslys"] } },
  { card: 'residual', name: { en: "Corks", de: "Korken", da: "Korkpropper" }, also: { da: ["propper"] } },
  { card: 'residual', name: { en: "Gift wrap", de: "Geschenkpapier", da: "Gavepapir" }, also: { en: ["wrapping paper"] } },
  { card: 'plastic', name: { en: "Disposable plastic cutlery and plates", de: "Einweggeschirr aus Plastik", da: "Engangsservice af plast" }, note: { en: "If clean. With food on it: residual waste", de: "Wenn sauber. Mit Essensresten: Restmüll", da: "Hvis det er rent. Med mad på: restaffald" }, also: { en: ["plastic forks", "paper plates"], de: ["Plastikbesteck"], da: ["plastikbestik"] } },
  { card: 'residual', name: { en: "Paper cups", de: "Pappbecher", da: "Papkrus" }, note: { en: "Coffee cups to go, too", de: "Auch Coffee-to-go-Becher", da: "Også kaffe-to-go-krus" }, also: { en: ["coffee cup"] } },
];
