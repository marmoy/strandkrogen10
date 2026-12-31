// Where everything is in the kitchen: cupboards → drawers → items, in every language.
// The kitchen page (KitchenFinder) is generated from this file: edit here to move or add an item.
// `also`: other words guests might search for (in any language they're listed under).
import type { Lang } from '../i18n/ui';

type Text = Record<Lang, string>;
export type Category = 'cooking' | 'baking' | 'serving' | 'drinks' | 'breakfast' | 'kids';
export interface Item { name: Text; cats: Category[]; also?: Partial<Record<Lang, string[]>> }
export interface Drawer { name: Text; photo: string; items: Item[] }
export interface Cupboard { name: Text; diagram: string; drawers: Drawer[] }

export const categories: { key: Category; icon: string; name: Text }[] = [
  { key: 'cooking', icon: 'cooking-pot', name: { en: 'Cooking', de: 'Kochen', da: 'Madlavning', es: 'Cocinar' } },
  { key: 'baking', icon: 'cake-slice', name: { en: 'Baking', de: 'Backen', da: 'Bagning', es: 'Repostería' } },
  { key: 'serving', icon: 'utensils', name: { en: 'Serving', de: 'Servieren', da: 'Servering', es: 'Servir' } },
  { key: 'drinks', icon: 'wine', name: { en: 'Drinks & bar', de: 'Getränke & Bar', da: 'Drikkevarer & bar', es: 'Bebidas y bar' } },
  { key: 'breakfast', icon: 'egg-fried', name: { en: 'Breakfast', de: 'Frühstück', da: 'Morgenmad', es: 'Desayuno' } },
  { key: 'kids', icon: 'baby', name: { en: 'Kids', de: 'Kinder', da: 'Børn', es: 'Niños' } },
];

export const cupboards: Cupboard[] = [
  {
    name: { en: "Next to the wall", de: "Neben der Wand", da: "Ved siden af væggen", es: "Junto a la pared" },
    diagram: "01.png",
    drawers: [
      {
        name: { en: "Top drawer", de: "Obere Schublade", da: "Øverste skuffe", es: "Cajón de arriba" },
        photo: "02.jpg",
        items: [
          { name: { en: "Children's utensils (forks, knives, spoons)", de: "Kinderbesteck (Gabeln, Messer, Löffel)", da: "Børnebestik (gafler, knive, skeer)", es: "Cubiertos infantiles (tenedores, cuchillos, cucharas)" }, cats: ["kids"], also: { en: ["kids cutlery", "children cutlery"], de: ["Kinderlöffel", "Kindergabel"], da: ["børnegaffel", "børneske"], es: ["cubiertos para niños", "cuchara infantil"] } },
          { name: { en: "Scissors", de: "Schere", da: "Saks", es: "Tijeras" }, cats: ["cooking"] },
          { name: { en: "Kitchen scale", de: "Küchenwaage", da: "Køkkenvægt", es: "Báscula de cocina" }, cats: ["cooking", "baking"], also: { en: ["scales", "weighing scale"], de: ["Waage"], da: ["vægt"], es: ["báscula", "balanza"] } },
        ],
      },
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe", es: "Cajón del medio" },
        photo: "03.jpg",
        items: [
          { name: { en: "Children's plates, bowls and cups", de: "Kinderteller, -schalen und -becher", da: "Børnetallerkener, -skåle og -kopper", es: "Platos, cuencos y vasos infantiles" }, cats: ["kids"], also: { en: ["kids plates", "kids cups", "plastic plates"], de: ["Kindergeschirr", "Plastikteller"], da: ["børneservice", "plastiktallerken"], es: ["platos para niños", "vasos para niños", "platos de plástico"] } },
          { name: { en: "Measuring cups", de: "Messbecher", da: "Målebægre", es: "Vasos medidores" }, cats: ["baking", "cooking"], also: { en: ["measuring jug"], de: ["Messkrug"], da: ["målekande", "litermål"], es: ["jarra medidora"] } },
          { name: { en: "Hand mixer", de: "Handrührgerät", da: "Håndmikser", es: "Batidora de varillas" }, cats: ["baking"], also: { en: ["electric whisk", "beater"], de: ["Mixer", "Rührgerät"], da: ["elpisker", "mixer"], es: ["batidora eléctrica", "varillas eléctricas"] } },
          { name: { en: "Hand blender", de: "Stabmixer", da: "Stavblender", es: "Batidora de mano" }, cats: ["cooking"], also: { en: ["stick blender", "immersion blender"], de: ["Pürierstab"], da: ["blender"], es: ["minipímer", "batidora de brazo"] } },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe", es: "Cajón de abajo" },
        photo: "04.jpg",
        items: [
          { name: { en: "Colander", de: "Nudelsieb", da: "Dørslag", es: "Escurridor" }, cats: ["cooking"], also: { en: ["sieve", "strainer"], de: ["Sieb", "Seiher"], da: ["si", "sigte"], es: ["colador", "tamiz"] } },
          { name: { en: "Grater", de: "Reibe", da: "Rivejern", es: "Rallador" }, cats: ["cooking"] },
          { name: { en: "Baking bowls", de: "Rührschüsseln", da: "Røreskåle", es: "Boles para repostería" }, cats: ["baking"], also: { en: ["mixing bowls"], de: ["Schüssel"], da: ["skål"], es: ["bol", "cuenco"] } },
        ],
      },
    ],
  },
  {
    name: { en: "Next to the oven", de: "Neben dem Backofen", da: "Ved siden af ovnen", es: "Junto al horno" },
    diagram: "05.png",
    drawers: [
      {
        name: { en: "Top drawer", de: "Obere Schublade", da: "Øverste skuffe", es: "Cajón de arriba" },
        photo: "06.jpg",
        items: [
          { name: { en: "Kitchen knives", de: "Küchenmesser", da: "Køkkenknive", es: "Cuchillos de cocina" }, cats: ["cooking"], also: { en: ["knife", "bread knife"], de: ["Messer", "Brotmesser"], da: ["kniv", "brødkniv"], es: ["cuchillo", "cuchillo de pan"] } },
          { name: { en: "Potato peeler", de: "Sparschäler", da: "Kartoffelskræller", es: "Pelapatatas" }, cats: ["cooking"], also: { en: ["peeler"], de: ["Kartoffelschäler", "Schäler"], da: ["skræller"], es: ["pelador"] } },
          { name: { en: "Cooking thermometer", de: "Küchenthermometer", da: "Stegetermometer", es: "Termómetro de cocina" }, cats: ["cooking"], also: { en: ["meat thermometer"], de: ["Fleischthermometer"], da: ["termometer"], es: ["termómetro para carne"] } },
          { name: { en: "Serving utensils", de: "Vorlegebesteck", da: "Serveringsredskaber", es: "Utensilios para servir" }, cats: ["serving"], also: { en: ["ladle", "salad servers"], de: ["Schöpfkelle", "Salatbesteck"], da: ["øse", "salatbestik"], es: ["cucharón", "cubiertos de ensalada"] } },
          { name: { en: "Cheese slicer", de: "Käsehobel", da: "Osteskærer", es: "Cortaquesos" }, cats: ["breakfast"], also: { en: ["cheese plane"], de: ["Käseschneider"], da: ["ostehøvl"], es: ["loncheador de queso"] } },
        ],
      },
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe", es: "Cajón del medio" },
        photo: "07.jpg",
        items: [
          { name: { en: "Bowls for breakfast and snacks", de: "Schalen für Frühstück und Snacks", da: "Skåle til morgenmad og snacks", es: "Cuencos para el desayuno y el picoteo" }, cats: ["breakfast", "serving"], also: { en: ["cereal bowls"], de: ["Müslischale"], da: ["morgenmadsskål"], es: ["tazón de cereales"] } },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe", es: "Cajón de abajo" },
        photo: "08.jpg",
        items: [
          { name: { en: "Cake tin", de: "Kuchenform", da: "Kageform", es: "Molde para bizcocho" }, cats: ["baking"] },
          { name: { en: "Baking pan", de: "Backform", da: "Bradepande", es: "Fuente de horno" }, cats: ["baking", "cooking"], also: { en: ["roasting tin", "oven dish"], de: ["Auflaufform"], da: ["ovnfast fad"], es: ["fuente para asar", "asadera"] } },
          { name: { en: "Pie dish", de: "Tarteform", da: "Tærteform", es: "Molde para tarta" }, cats: ["baking"], also: { en: ["tart tin", "quiche dish"], de: ["Quicheform"], da: ["tærtefad"], es: ["tartera", "molde para quiche"] } },
        ],
      },
    ],
  },
  {
    name: { en: "Above and below the ovens", de: "Über und unter den Backöfen", da: "Over og under ovnene", es: "Encima y debajo de los hornos" },
    diagram: "09.png",
    drawers: [
      {
        name: { en: "Cupboard above", de: "Schrank darüber", da: "Skabet ovenover", es: "Armario de arriba" },
        photo: "10.jpg",
        items: [
          { name: { en: "Juicer", de: "Saftpresse", da: "Juicepresser", es: "Exprimidor" }, cats: ["breakfast"], also: { en: ["citrus press"], de: ["Zitruspresse"], da: ["citruspresser"], es: ["exprimidor de cítricos"] } },
        ],
      },
      {
        name: { en: "Drawer below", de: "Schublade darunter", da: "Skuffen nedenunder", es: "Cajón de abajo" },
        photo: "11.jpg",
        items: [
          { name: { en: "Oven trays", de: "Backbleche", da: "Bageplader", es: "Bandejas de horno" }, cats: ["baking", "cooking"], also: { en: ["baking sheet"], de: ["Ofenblech"], da: ["bageplade"], es: ["bandeja de horno"] } },
        ],
      },
    ],
  },
  {
    name: { en: "Below the stove", de: "Unter dem Kochfeld", da: "Under kogepladen", es: "Debajo de la placa" },
    diagram: "12.png",
    drawers: [
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe", es: "Cajón del medio" },
        photo: "13.jpg",
        items: [
          { name: { en: "Pans", de: "Pfannen", da: "Pander", es: "Sartenes" }, cats: ["cooking"], also: { en: ["frying pan", "skillet"], de: ["Bratpfanne"], da: ["pande", "stegepande"], es: ["sartén", "paellera"] } },
          { name: { en: "Lids", de: "Deckel", da: "Låg", es: "Tapas" }, cats: ["cooking"] },
          { name: { en: "Trivets", de: "Untersetzer", da: "Bordskånere", es: "Salvamanteles" }, cats: ["cooking", "serving"], also: { en: ["pot stand", "hot pad"], de: ["Topfuntersetzer"], da: ["gryderist"], es: ["salvamantel", "posafuentes"] } },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe", es: "Cajón de abajo" },
        photo: "14.jpg",
        items: [
          { name: { en: "Pots", de: "Töpfe", da: "Gryder", es: "Ollas" }, cats: ["cooking"], also: { en: ["saucepan"], de: ["Kochtopf"], da: ["gryde", "kasserolle"], es: ["cazo", "cacerola"] } },
        ],
      },
    ],
  },
  {
    name: { en: "Next to the fridge", de: "Neben dem Kühlschrank", da: "Ved siden af køleskabet", es: "Junto a la nevera" },
    diagram: "15.png",
    drawers: [
      {
        name: { en: "Top drawer", de: "Obere Schublade", da: "Øverste skuffe", es: "Cajón de arriba" },
        photo: "16.jpg",
        items: [
          { name: { en: "Cutlery (forks, knives, spoons)", de: "Besteck (Gabeln, Messer, Löffel)", da: "Bestik (gafler, knive, skeer)", es: "Cubiertos (tenedores, cuchillos, cucharas)" }, cats: ["serving"], also: { en: ["silverware"], de: ["Gabel", "Löffel"], da: ["gaffel", "ske"], es: ["tenedor", "cuchara"] } },
          { name: { en: "Whisk", de: "Schneebesen", da: "Piskeris", es: "Varillas" }, cats: ["baking", "cooking"] },
          { name: { en: "Spatulas", de: "Pfannenwender", da: "Spatler", es: "Espátulas" }, cats: ["cooking"], also: { en: ["turner", "flipper"], de: ["Spatel"], da: ["paletkniv", "stegespade"], es: ["paleta", "espátula"] } },
          { name: { en: "Garlic press", de: "Knoblauchpresse", da: "Hvidløgspresser", es: "Prensa de ajos" }, cats: ["cooking"] },
          { name: { en: "Egg slicer", de: "Eierschneider", da: "Æggedeler", es: "Cortahuevos" }, cats: ["breakfast"] },
          { name: { en: "Pizza cutter", de: "Pizzaschneider", da: "Pizzaskærer", es: "Cortapizzas" }, cats: ["serving"] },
          { name: { en: "Can opener", de: "Dosenöffner", da: "Dåseåbner", es: "Abrelatas" }, cats: ["cooking"], also: { en: ["tin opener"], es: ["abridor de latas"] } },
          { name: { en: "Hand mixer attachments", de: "Aufsätze für das Handrührgerät", da: "Tilbehør til håndmikser", es: "Accesorios de la batidora de varillas" }, cats: ["baking"] },
          { name: { en: "Hand blender blade", de: "Messer für den Stabmixer", da: "Kniv til stavblender", es: "Cuchilla de la batidora de mano" }, cats: ["cooking"] },
        ],
      },
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe", es: "Cajón del medio" },
        photo: "17.jpg",
        items: [
          { name: { en: "Plates (small, large, deep)", de: "Teller (klein, groß, tief)", da: "Tallerkener (små, store, dybe)", es: "Platos (pequeños, grandes, hondos)" }, cats: ["serving"], also: { en: ["dinner plates", "soup plates"], de: ["Suppenteller"], da: ["dyb tallerken"], es: ["plato llano", "plato hondo"] } },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe", es: "Cajón de abajo" },
        photo: "18.jpg",
        items: [
          { name: { en: "Serving bowls, trays and plates", de: "Servierschüsseln, -tabletts und -platten", da: "Serveringsskåle, -bakker og -fade", es: "Cuencos, bandejas y fuentes para servir" }, cats: ["serving"], also: { en: ["salad bowl", "platter"], de: ["Salatschüssel", "Servierplatte"], da: ["salatskål", "fad"], es: ["ensaladera", "fuente"] } },
        ],
      },
    ],
  },
  {
    name: { en: "Next to the wine fridge", de: "Neben dem Weinkühlschrank", da: "Ved siden af vinkøleskabet", es: "Junto a la vinoteca" },
    diagram: "19.png",
    drawers: [
      {
        name: { en: "Top drawer", de: "Obere Schublade", da: "Øverste skuffe", es: "Cajón de arriba" },
        photo: "20.jpg",
        items: [
          { name: { en: "Wine opener", de: "Korkenzieher", da: "Proptrækker", es: "Sacacorchos" }, cats: ["drinks"], also: { en: ["corkscrew"], de: ["Weinöffner"], da: ["vinoplukker"], es: ["abridor de vino"] } },
          { name: { en: "Bottle opener", de: "Flaschenöffner", da: "Oplukker", es: "Abrebotellas" }, cats: ["drinks"], also: { en: ["beer opener"], de: ["Bieröffner"], da: ["ølåbner"], es: ["abridor"] } },
          { name: { en: "Nutcracker", de: "Nussknacker", da: "Nøddeknækker", es: "Cascanueces" }, cats: ["serving"] },
        ],
      },
      {
        name: { en: "Middle drawer", de: "Mittlere Schublade", da: "Midterste skuffe", es: "Cajón del medio" },
        photo: "21.jpg",
        items: [
          { name: { en: "Champagne bucket", de: "Sektkühler", da: "Champagnekøler", es: "Champanera" }, cats: ["drinks"], also: { en: ["wine cooler"], de: ["Weinkühler"], da: ["vinkøler"], es: ["enfriador de vino"] } },
          { name: { en: "Ice bucket", de: "Eiskübel", da: "Isspand", es: "Cubitera" }, cats: ["drinks"] },
          { name: { en: "Cocktail shaker", de: "Cocktailshaker", da: "Cocktailshaker", es: "Coctelera" }, cats: ["drinks"] },
        ],
      },
      {
        name: { en: "Bottom drawer", de: "Untere Schublade", da: "Nederste skuffe", es: "Cajón de abajo" },
        photo: "22.jpg",
        items: [
          { name: { en: "Wine glasses", de: "Weingläser", da: "Vinglas", es: "Copas de vino" }, cats: ["drinks"] },
        ],
      },
    ],
  },
  {
    name: { en: "Tall cupboard by the microwave", de: "Hochschrank bei der Mikrowelle", da: "Højskabet ved mikrobølgeovnen", es: "Armario alto junto al microondas" },
    diagram: "23.png",
    drawers: [
      {
        name: { en: "Upper shelf", de: "Oberer Regalboden", da: "Øverste hylde", es: "Estante de arriba" },
        photo: "25.jpg",
        items: [
          { name: { en: "Carafes", de: "Karaffen", da: "Karafler", es: "Jarras" }, cats: ["drinks", "serving"], also: { en: ["jug", "pitcher", "water jug"], de: ["Krug", "Wasserkrug"], da: ["kande", "vandkande"], es: ["jarra", "jarra de agua", "decantador"] } },
          { name: { en: "Cake stand", de: "Tortenständer", da: "Kagefad", es: "Soporte para tartas" }, cats: ["baking", "serving"] },
        ],
      },
      {
        name: { en: "Glass drawer", de: "Gläserauszug", da: "Glasskuffe", es: "Cajón de vasos" },
        photo: "27.jpg",
        items: [
          { name: { en: "Glasses", de: "Gläser", da: "Glas", es: "Vasos" }, cats: ["drinks"], also: { en: ["drinking glasses", "tumblers"], de: ["Trinkgläser", "Wassergläser"], da: ["drikkeglas", "vandglas"], es: ["vaso", "vasos de agua"] } },
        ],
      },
      {
        name: { en: "Cup drawer", de: "Tassenauszug", da: "Kopskuffe", es: "Cajón de tazas" },
        photo: "28.jpg",
        items: [
          { name: { en: "Coffee cups", de: "Kaffeetassen", da: "Kaffekopper", es: "Tazas de café" }, cats: ["breakfast", "drinks"], also: { en: ["mugs", "tea cups"], de: ["Tassen", "Becher"], da: ["krus", "tekopper"], es: ["tazas", "tazas de té"] } },
          { name: { en: "Egg cups", de: "Eierbecher", da: "Æggebægre", es: "Hueveras" }, cats: ["breakfast"] },
        ],
      },
      {
        name: { en: "Second glass drawer", de: "Zweiter Gläserauszug", da: "Anden glasskuffe", es: "Segundo cajón de vasos" },
        photo: "29.jpg",
        items: [
          { name: { en: "Cocktail glasses", de: "Cocktailgläser", da: "Cocktailglas", es: "Copas de cóctel" }, cats: ["drinks"] },
          { name: { en: "Shot glasses", de: "Schnapsgläser", da: "Shotglas", es: "Vasos de chupito" }, cats: ["drinks"] },
        ],
      },
      {
        name: { en: "Lower shelves", de: "Untere Regalböden", da: "Nederste hylder", es: "Estantes de abajo" },
        photo: "30.jpg",
        items: [
          { name: { en: "Kettle", de: "Wasserkocher", da: "Elkedel", es: "Hervidor de agua" }, cats: ["breakfast", "drinks"], also: { en: ["water boiler"], da: ["kedel"], es: ["hervidor"] } },
          { name: { en: "Coffee pot", de: "Kaffeekanne", da: "Kaffekande", es: "Cafetera" }, cats: ["breakfast", "drinks"], also: { en: ["coffee maker", "french press"], de: ["Kaffeebereiter"], da: ["stempelkande"], es: ["cafetera de émbolo", "cafetera francesa"] } },
          { name: { en: "Bread baskets", de: "Brotkörbe", da: "Brødkurve", es: "Paneras" }, cats: ["breakfast", "serving"] },
          { name: { en: "Teapot", de: "Teekanne", da: "Tekande", es: "Tetera" }, cats: ["breakfast", "drinks"] },
          { name: { en: "Toaster", de: "Toaster", da: "Brødrister", es: "Tostadora" }, cats: ["breakfast"], also: { en: ["toast"], de: ["Toast"], da: ["toaster"], es: ["tostadas"] } },
          { name: { en: "Serving trays", de: "Serviertabletts", da: "Serveringsbakker", es: "Bandejas para servir" }, cats: ["serving"] },
        ],
      },
      {
        name: { en: "Microwave", de: "Mikrowelle", da: "Mikrobølgeovn", es: "Microondas" },
        photo: "26.jpg",
        items: [
        ],
      },
    ],
  },
  {
    name: { en: "Below the sink", de: "Unter der Spüle", da: "Under vasken", es: "Debajo del fregadero" },
    diagram: "31.png",
    drawers: [
      {
        name: { en: "Cupboard", de: "Schrank", da: "Skab", es: "Armario" },
        photo: "32.jpg",
        items: [
        ],
      },
    ],
  },
];
