// Where everything is in the kitchen: cupboards → drawers → items, in all three languages.
// The kitchen page (KitchenFinder) is generated from this file: edit here to move or add an item.
// `also`: other words guests might search for (in any language they're listed under).
import type { Lang } from '../i18n/ui';

type Text = Record<Lang, string>;
export type Category = 'cooking' | 'baking' | 'serving' | 'drinks' | 'breakfast' | 'kids';
export interface Item { name: Text; cats: Category[]; also?: Partial<Record<Lang, string[]>> }
export interface Drawer { name: Text; photo: string; items: Item[] }
export interface Cupboard { name: Text; diagram: string; drawers: Drawer[] }

export const categories: { key: Category; icon: string; name: Text }[] = [
  { key: 'cooking', icon: 'cooking-pot', name: { en: 'Cooking', de: 'Kochen', da: 'Madlavning' } },
  { key: 'baking', icon: 'cake-slice', name: { en: 'Baking', de: 'Backen', da: 'Bagning' } },
  { key: 'serving', icon: 'utensils', name: { en: 'Serving', de: 'Servieren', da: 'Servering' } },
  { key: 'drinks', icon: 'wine', name: { en: 'Drinks & bar', de: 'Getränke & Bar', da: 'Drikkevarer & bar' } },
  { key: 'breakfast', icon: 'egg-fried', name: { en: 'Breakfast', de: 'Frühstück', da: 'Morgenmad' } },
  { key: 'kids', icon: 'baby', name: { en: 'Kids', de: 'Kinder', da: 'Børn' } },
];

export const cupboards: Cupboard[] = [
  {
    name: { en: "Between the dishwasher and the wall", de: "Zwischen Geschirrspüler und Wand", da: "Mellem opvaskemaskinen og væggen" },
    diagram: "01.png",
    drawers: [
      {
        name: { en: "Top drawer", de: "Obere Schublade", da: "Øverste skuffe" },
        photo: "02.jpg",
        items: [
          { name: { en: "Children's utensils (forks, knives, spoons)", de: "Kinderbesteck (Gabeln, Messer, Löffel)", da: "Børnebestik (gafler, knive, skeer)" }, cats: ["kids"], also: { en: ["kids cutlery", "children cutlery"], de: ["Kinderlöffel", "Kindergabel"], da: ["børnegaffel", "børneske"] } },
          { name: { en: "Scissors", de: "Schere", da: "Saks" }, cats: ["cooking"] },
          { name: { en: "Kitchen scale", de: "Küchenwaage", da: "Køkkenvægt" }, cats: ["cooking", "baking"], also: { en: ["scales", "weighing scale"], de: ["Waage"], da: ["vægt"] } },
        ],
      },
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe" },
        photo: "03.jpg",
        items: [
          { name: { en: "Children's plates, bowls and cups", de: "Kinderteller, -schalen und -becher", da: "Børnetallerkener, -skåle og -kopper" }, cats: ["kids"], also: { en: ["kids plates", "kids cups", "plastic plates"], de: ["Kindergeschirr", "Plastikteller"], da: ["børneservice", "plastiktallerken"] } },
          { name: { en: "Measuring cups", de: "Messbecher", da: "Målebægre" }, cats: ["baking", "cooking"], also: { en: ["measuring jug"], de: ["Messkrug"], da: ["målekande", "litermål"] } },
          { name: { en: "Hand mixer", de: "Handrührgerät", da: "Håndmikser" }, cats: ["baking"], also: { en: ["electric whisk", "beater"], de: ["Mixer", "Rührgerät"], da: ["elpisker", "mixer"] } },
          { name: { en: "Hand blender", de: "Stabmixer", da: "Stavblender" }, cats: ["cooking"], also: { en: ["stick blender", "immersion blender"], de: ["Pürierstab"], da: ["blender"] } },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe" },
        photo: "04.jpg",
        items: [
          { name: { en: "Colander", de: "Nudelsieb", da: "Dørslag" }, cats: ["cooking"], also: { en: ["sieve", "strainer"], de: ["Sieb", "Seiher"], da: ["si", "sigte"] } },
          { name: { en: "Grater", de: "Reibe", da: "Rivejern" }, cats: ["cooking"] },
          { name: { en: "Baking bowls", de: "Rührschüsseln", da: "Røreskåle" }, cats: ["baking"], also: { en: ["mixing bowls"], de: ["Schüssel"], da: ["skål"] } },
        ],
      },
    ],
  },
  {
    name: { en: "Between the oven and the stove", de: "Zwischen Backofen und Kochfeld", da: "Mellem ovnen og kogepladen" },
    diagram: "05.png",
    drawers: [
      {
        name: { en: "Top drawer", de: "Obere Schublade", da: "Øverste skuffe" },
        photo: "06.jpg",
        items: [
          { name: { en: "Kitchen knives", de: "Küchenmesser", da: "Køkkenknive" }, cats: ["cooking"], also: { en: ["knife", "bread knife"], de: ["Messer", "Brotmesser"], da: ["kniv", "brødkniv"] } },
          { name: { en: "Potato peeler", de: "Sparschäler", da: "Kartoffelskræller" }, cats: ["cooking"], also: { en: ["peeler"], de: ["Kartoffelschäler", "Schäler"], da: ["skræller"] } },
          { name: { en: "Cooking thermometer", de: "Küchenthermometer", da: "Stegetermometer" }, cats: ["cooking"], also: { en: ["meat thermometer"], de: ["Fleischthermometer"], da: ["termometer"] } },
          { name: { en: "Serving utensils", de: "Vorlegebesteck", da: "Serveringsredskaber" }, cats: ["serving"], also: { en: ["ladle", "salad servers"], de: ["Schöpfkelle", "Salatbesteck"], da: ["øse", "salatbestik"] } },
          { name: { en: "Cheese slicer", de: "Käsehobel", da: "Osteskærer" }, cats: ["breakfast"], also: { en: ["cheese plane"], de: ["Käseschneider"], da: ["ostehøvl"] } },
        ],
      },
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe" },
        photo: "07.jpg",
        items: [
          { name: { en: "Bowls for breakfast and snacks", de: "Schalen für Frühstück und Snacks", da: "Skåle til morgenmad og snacks" }, cats: ["breakfast", "serving"], also: { en: ["cereal bowls"], de: ["Müslischale"], da: ["morgenmadsskål"] } },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe" },
        photo: "08.jpg",
        items: [
          { name: { en: "Cake tin", de: "Kuchenform", da: "Kageform" }, cats: ["baking"] },
          { name: { en: "Baking pan", de: "Backform", da: "Bradepande" }, cats: ["baking", "cooking"], also: { en: ["roasting tin", "oven dish"], de: ["Auflaufform"], da: ["ovnfast fad"] } },
          { name: { en: "Pie dish", de: "Tarteform", da: "Tærteform" }, cats: ["baking"], also: { en: ["tart tin", "quiche dish"], de: ["Quicheform"], da: ["tærtefad"] } },
        ],
      },
    ],
  },
  {
    name: { en: "By the ovens", de: "Bei den Backöfen", da: "Ved ovnene" },
    diagram: "09.png",
    drawers: [
      {
        name: { en: "Cupboard above", de: "Schrank darüber", da: "Skabet ovenover" },
        photo: "10.jpg",
        items: [
          { name: { en: "Juicer", de: "Saftpresse", da: "Juicepresser" }, cats: ["breakfast"], also: { en: ["citrus press"], de: ["Zitruspresse"], da: ["citruspresser"] } },
        ],
      },
      {
        name: { en: "Drawer below", de: "Schublade darunter", da: "Skuffen nedenunder" },
        photo: "11.jpg",
        items: [
          { name: { en: "Oven trays", de: "Backbleche", da: "Bageplader" }, cats: ["baking", "cooking"], also: { en: ["baking sheet"], de: ["Ofenblech"], da: ["bageplade"] } },
        ],
      },
    ],
  },
  {
    name: { en: "Below the stove", de: "Unter dem Kochfeld", da: "Under kogepladen" },
    diagram: "12.png",
    drawers: [
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe" },
        photo: "13.jpg",
        items: [
          { name: { en: "Pans", de: "Pfannen", da: "Pander" }, cats: ["cooking"], also: { en: ["frying pan", "skillet"], de: ["Bratpfanne"], da: ["pande", "stegepande"] } },
          { name: { en: "Lids", de: "Deckel", da: "Låg" }, cats: ["cooking"] },
          { name: { en: "Trivets", de: "Untersetzer", da: "Bordskånere" }, cats: ["cooking", "serving"], also: { en: ["pot stand", "hot pad"], de: ["Topfuntersetzer"], da: ["gryderist"] } },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe" },
        photo: "14.jpg",
        items: [
          { name: { en: "Pots", de: "Töpfe", da: "Gryder" }, cats: ["cooking"], also: { en: ["saucepan"], de: ["Kochtopf"], da: ["gryde", "kasserolle"] } },
        ],
      },
    ],
  },
  {
    name: { en: "Between the stove and the fridge", de: "Zwischen Kochfeld und Kühlschrank", da: "Mellem kogepladen og køleskabet" },
    diagram: "15.png",
    drawers: [
      {
        name: { en: "Top drawer", de: "Obere Schublade", da: "Øverste skuffe" },
        photo: "16.jpg",
        items: [
          { name: { en: "Cutlery (forks, knives, spoons)", de: "Besteck (Gabeln, Messer, Löffel)", da: "Bestik (gafler, knive, skeer)" }, cats: ["serving"], also: { en: ["silverware"], de: ["Gabel", "Löffel"], da: ["gaffel", "ske"] } },
          { name: { en: "Whisk", de: "Schneebesen", da: "Piskeris" }, cats: ["baking", "cooking"] },
          { name: { en: "Spatulas", de: "Pfannenwender", da: "Spatler" }, cats: ["cooking"], also: { en: ["turner", "flipper"], de: ["Spatel"], da: ["paletkniv", "stegespade"] } },
          { name: { en: "Garlic press", de: "Knoblauchpresse", da: "Hvidløgspresser" }, cats: ["cooking"] },
          { name: { en: "Egg slicer", de: "Eierschneider", da: "Æggedeler" }, cats: ["breakfast"] },
          { name: { en: "Pizza cutter", de: "Pizzaschneider", da: "Pizzaskærer" }, cats: ["serving"] },
          { name: { en: "Can opener", de: "Dosenöffner", da: "Dåseåbner" }, cats: ["cooking"], also: { en: ["tin opener"] } },
          { name: { en: "Hand mixer attachments", de: "Aufsätze für das Handrührgerät", da: "Tilbehør til håndmikser" }, cats: ["baking"] },
          { name: { en: "Hand blender blade", de: "Messer für den Stabmixer", da: "Kniv til stavblender" }, cats: ["cooking"] },
        ],
      },
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe" },
        photo: "17.jpg",
        items: [
          { name: { en: "Plates (small, large, deep)", de: "Teller (klein, groß, tief)", da: "Tallerkener (små, store, dybe)" }, cats: ["serving"], also: { en: ["dinner plates", "soup plates"], de: ["Suppenteller"], da: ["dyb tallerken"] } },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe" },
        photo: "18.jpg",
        items: [
          { name: { en: "Serving bowls, trays and plates", de: "Servierschüsseln, -tabletts und -platten", da: "Serveringsskåle, -bakker og -fade" }, cats: ["serving"], also: { en: ["salad bowl", "platter"], de: ["Salatschüssel", "Servierplatte"], da: ["salatskål", "fad"] } },
        ],
      },
    ],
  },
  {
    name: { en: "By the wine fridge", de: "Beim Weinkühlschrank", da: "Ved vinkøleskabet" },
    diagram: "19.png",
    drawers: [
      {
        name: { en: "Top drawer", de: "Obere Schublade", da: "Øverste skuffe" },
        photo: "20.jpg",
        items: [
          { name: { en: "Wine opener", de: "Korkenzieher", da: "Proptrækker" }, cats: ["drinks"], also: { en: ["corkscrew"], de: ["Weinöffner"], da: ["vinoplukker"] } },
          { name: { en: "Bottle opener", de: "Flaschenöffner", da: "Oplukker" }, cats: ["drinks"], also: { en: ["beer opener"], de: ["Bieröffner"], da: ["ølåbner"] } },
          { name: { en: "Nutcracker", de: "Nussknacker", da: "Nøddeknækker" }, cats: ["serving"] },
        ],
      },
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe" },
        photo: "21.jpg",
        items: [
          { name: { en: "Champagne bucket", de: "Sektkühler", da: "Champagnekøler" }, cats: ["drinks"], also: { en: ["wine cooler"], de: ["Weinkühler"], da: ["vinkøler"] } },
          { name: { en: "Ice bucket", de: "Eiskübel", da: "Isspand" }, cats: ["drinks"] },
          { name: { en: "Cocktail shaker", de: "Cocktailshaker", da: "Cocktailshaker" }, cats: ["drinks"] },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe" },
        photo: "22.jpg",
        items: [
          { name: { en: "Wine glasses", de: "Weingläser", da: "Vinglas" }, cats: ["drinks"] },
        ],
      },
    ],
  },
  {
    name: { en: "Tall cupboard by the microwave", de: "Hochschrank bei der Mikrowelle", da: "Højskabet ved mikrobølgeovnen" },
    diagram: "23.png",
    drawers: [
      {
        name: { en: "Upper shelf", de: "Oberer Regalboden", da: "Øverste hylde" },
        photo: "25.jpg",
        items: [
          { name: { en: "Carafes", de: "Karaffen", da: "Karafler" }, cats: ["drinks", "serving"], also: { en: ["jug", "pitcher", "water jug"], de: ["Krug", "Wasserkrug"], da: ["kande", "vandkande"] } },
          { name: { en: "Cake stand", de: "Tortenständer", da: "Kagefad" }, cats: ["baking", "serving"] },
        ],
      },
      {
        name: { en: "Glass drawer", de: "Gläserauszug", da: "Glasskuffe" },
        photo: "27.jpg",
        items: [
          { name: { en: "Glasses", de: "Gläser", da: "Glas" }, cats: ["drinks"], also: { en: ["drinking glasses", "tumblers"], de: ["Trinkgläser", "Wassergläser"], da: ["drikkeglas", "vandglas"] } },
        ],
      },
      {
        name: { en: "Cup drawer", de: "Tassenauszug", da: "Kopskuffe" },
        photo: "28.jpg",
        items: [
          { name: { en: "Coffee cups", de: "Kaffeetassen", da: "Kaffekopper" }, cats: ["breakfast", "drinks"], also: { en: ["mugs", "tea cups"], de: ["Tassen", "Becher"], da: ["krus", "tekopper"] } },
          { name: { en: "Egg cups", de: "Eierbecher", da: "Æggebægre" }, cats: ["breakfast"] },
        ],
      },
      {
        name: { en: "Second glass drawer", de: "Zweiter Gläserauszug", da: "Anden glasskuffe" },
        photo: "29.jpg",
        items: [
          { name: { en: "Cocktail glasses", de: "Cocktailgläser", da: "Cocktailglas" }, cats: ["drinks"] },
          { name: { en: "Shot glasses", de: "Schnapsgläser", da: "Shotglas" }, cats: ["drinks"] },
        ],
      },
      {
        name: { en: "Lower shelves", de: "Untere Regalböden", da: "Nederste hylder" },
        photo: "30.jpg",
        items: [
          { name: { en: "Kettle", de: "Wasserkocher", da: "Elkedel" }, cats: ["breakfast", "drinks"], also: { en: ["water boiler"], da: ["kedel"] } },
          { name: { en: "Coffee pot", de: "Kaffeekanne", da: "Kaffekande" }, cats: ["breakfast", "drinks"], also: { en: ["coffee maker", "french press"], de: ["Kaffeebereiter"], da: ["stempelkande"] } },
          { name: { en: "Bread baskets", de: "Brotkörbe", da: "Brødkurve" }, cats: ["breakfast", "serving"] },
          { name: { en: "Teapot", de: "Teekanne", da: "Tekande" }, cats: ["breakfast", "drinks"] },
          { name: { en: "Toaster", de: "Toaster", da: "Brødrister" }, cats: ["breakfast"], also: { en: ["toast"], de: ["Toast"], da: ["toaster"] } },
          { name: { en: "Serving trays", de: "Serviertabletts", da: "Serveringsbakker" }, cats: ["serving"] },
        ],
      },
      {
        name: { en: "Microwave", de: "Mikrowelle", da: "Mikrobølgeovn" },
        photo: "26.jpg",
        items: [
        ],
      },
    ],
  },
  {
    name: { en: "Below the sink", de: "Unter der Spüle", da: "Under vasken" },
    diagram: "31.png",
    drawers: [
      {
        name: { en: "Cupboard", de: "Schrank", da: "Skab" },
        photo: "32.jpg",
        items: [
        ],
      },
    ],
  },
];
