export type ProductCategorySlug =
  | "sweaters"
  | "cardigans"
  | "dresses"
  | "accessories"
  | "cashmere";

export type GenderTag = "Women" | "Men" | "Unisex";

export interface ProductStyle {
  slug: string;
  code: string;
  name: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  gender: GenderTag;
  gauge: string;
  yarn: string;
  yarnFilter: "Cashmere" | "Merino Wool" | "Lambswool" | "Cotton Blend" | "Alpaca / Mohair";
  weight: string;
  moq: string;
  sampleTime: string;
  image: string;
  gallery?: string[];
  summary: string;
  details: string[];
  customizations: string[];
  featured?: boolean;
}

export interface CategoryInfo {
  slug: ProductCategorySlug;
  name: string;
  subtitle: string;
  image: string;
  moq: string;
  gauges: string;
}

export const categories: CategoryInfo[] = [
  {
    slug: "sweaters",
    name: "Sweaters",
    subtitle: "Crewnecks, turtlenecks, cable knits, and half-zips in 3G–16G.",
    image: "/images/cat-sweaters.jpg",
    moq: "300 pcs / style",
    gauges: "3G–16G",
  },
  {
    slug: "cardigans",
    name: "Cardigans",
    subtitle: "Button-front, cropped, shawl-collar, and belted styles with custom trims.",
    image: "/images/cat-cardigans.jpg",
    moq: "300 pcs / style",
    gauges: "5G–14G",
  },
  {
    slug: "dresses",
    name: "Knit Dresses",
    subtitle: "Ribbed midi, column, and fine-gauge sweater dresses with clean drape.",
    image: "/images/cat-dresses.jpg",
    moq: "300 pcs / style",
    gauges: "12G–16G",
  },
  {
    slug: "accessories",
    name: "Hats & Scarves",
    subtitle: "Ribbed beanies, balaclavas, fringed scarves, and coordinated gift sets.",
    image: "/images/cat-accessories.jpg",
    moq: "300 pcs / style",
    gauges: "5G–12G",
  },
  {
    slug: "cashmere",
    name: "Cashmere Collection",
    subtitle: "100% cashmere and wool-cashmere reference silhouettes for luxury labels.",
    image: "/images/hero-knitwear.jpg",
    moq: "200–300 pcs / style",
    gauges: "7G–14G",
  },
];

export const products: ProductStyle[] = [
  {
    slug: "fisherman-rib-crewneck",
    code: "KL-SW-101",
    name: "Fisherman Rib Crewneck Sweater",
    category: "sweaters",
    categoryLabel: "Sweaters",
    gender: "Unisex",
    gauge: "5G",
    yarn: "80% Extra-Fine Merino / 20% Recycled Nylon",
    yarnFilter: "Merino Wool",
    weight: "580g (Size M)",
    moq: "300 pcs / style",
    sampleTime: "3–5 days",
    image: "/images/cat-sweaters.jpg",
    summary:
      "Chunky half-cardigan fisherman rib pullover with saddle shoulder shaping and double-linked collar.",
    details: [
      "5G computerized flat-knit half-cardigan stitch",
      "Fully fashioned saddle shoulders with reinforced linking",
      "2x2 ribbed cuffs and hem engineered for recovery",
      "Pre-washed for lofted hand-feel and shrinkage control",
    ],
    customizations: [
      "Custom Pantone yarn dyeing",
      "Available in 100% lambswool, cotton, or merino",
      "Woven main label, size tab, and care label",
      "Embroidery or tonal logo patch",
    ],
    featured: true,
  },
  {
    slug: "merino-horn-button-cardigan",
    code: "KL-CD-204",
    name: "Merino Horn-Button Cardigan",
    category: "cardigans",
    categoryLabel: "Cardigans",
    gender: "Women",
    gauge: "12G",
    yarn: "100% Australian Merino Wool (19.5μm)",
    yarnFilter: "Merino Wool",
    weight: "340g (Size S)",
    moq: "300 pcs / style",
    sampleTime: "3–5 days",
    image: "/images/cat-cardigans.jpg",
    summary:
      "Refined everyday V-neck cardigan featuring tubular double-knit placket and natural horn buttons.",
    details: [
      "12G fine plain jersey body with crisp 1x1 rib trim",
      "Tubular reinforced placket prevents curling",
      "Natural horn or corozo buttons matched to dye lot",
      "Anti-pilling soft finish wash treatment",
    ],
    customizations: [
      "Cropped, boxy, or relaxed tunic lengths",
      "Corozo, mother-of-pearl, or engraved metal buttons",
      "Custom branded polybag and folded tissue packing",
    ],
    featured: true,
  },
  {
    slug: "ribbed-merino-midi-dress",
    code: "KL-DR-302",
    name: "Sculpted Ribbed Midi Knit Dress",
    category: "dresses",
    categoryLabel: "Knit Dresses",
    gender: "Women",
    gauge: "14G",
    yarn: "70% Merino Wool / 30% Cashmere",
    yarnFilter: "Cashmere",
    weight: "490g (Size S)",
    moq: "300 pcs / style",
    sampleTime: "4–5 days",
    image: "/images/cat-dresses.jpg",
    summary:
      "Clean architectural column knit dress engineered with variable rib tension for natural drape and stretch.",
    details: [
      "14G variable 2x1 rib structure for subtle waist shaping",
      "Mock-neck collar with clean tubular turnback edge",
      "Non-sheer density tested under natural & studio lighting",
      "Side split option for ease of movement",
    ],
    customizations: [
      "Viscose/nylon or organic cotton blend options for SS collections",
      "Sleeveless, cap-sleeve, or long-sleeve variations",
      "Custom hangtags and export-ready barcode stickers",
    ],
    featured: true,
  },
  {
    slug: "cashmere-beanie-scarf-set",
    code: "KL-AC-408",
    name: "Ribbed Cashmere Beanie & Scarf Set",
    category: "accessories",
    categoryLabel: "Hats & Scarves",
    gender: "Unisex",
    gauge: "7G",
    yarn: "100% Inner Mongolian Cashmere (2-ply)",
    yarnFilter: "Cashmere",
    weight: "Beanie 85g / Scarf 240g",
    moq: "300 pcs / style",
    sampleTime: "5–7 days",
    image: "/images/cat-accessories.jpg",
    summary:
      "Coordinated winter accessory program pairing a classic fisherman cuff beanie with a generous brushed scarf.",
    details: [
      "6-dart crown construction for clean head fit",
      "Double-turn ribbed cuff suitable for woven patch or embroidery",
      "Soft brushed finish with clean twisted fringe option",
      "Individual or matched gift-box packing supported",
    ],
    customizations: [
      "Lambswool, merino, or alpaca-blend alternatives",
      "Custom leather/suede or woven brand tabs",
      "Matched seasonal colorways across hat & scarf",
    ],
    featured: true,
  },
  {
    slug: "heritage-cable-knit-pullover",
    code: "KL-SW-112",
    name: "Heritage Cable-Knit Pullover",
    category: "sweaters",
    categoryLabel: "Sweaters",
    gender: "Men",
    gauge: "7G",
    yarn: "100% RWS Lambswool",
    yarnFilter: "Lambswool",
    weight: "610g (Size L)",
    moq: "300 pcs / style",
    sampleTime: "3–5 days",
    image: "/images/hero-knitwear.jpg",
    summary:
      "Classic all-over Aran cable pattern knitted on computerized Steiger flat machines with crisp stitch relief.",
    details: [
      "Balanced multi-strand cable layout front and back",
      "Full-fashioned armhole and neckline shaping",
      "Heavyweight warmth ideal for AW retail programs",
      "Brushed or unbrushed finish options",
    ],
    customizations: [
      "Adjust cable scale and body fit (slim / relaxed / boxy)",
      "Custom necktape, main label, and size run XS–XXL",
      "Available as crewneck, V-neck, or quarter-zip",
    ],
    featured: false,
  },
  {
    slug: "brushed-alpaca-cardigan",
    code: "KL-CD-215",
    name: "Brushed Alpaca Relaxed Cardigan",
    category: "cardigans",
    categoryLabel: "Cardigans",
    gender: "Women",
    gauge: "5G",
    yarn: "55% Baby Alpaca / 25% Merino / 20% Recycled Nylon",
    yarnFilter: "Alpaca / Mohair",
    weight: "420g (Size S)",
    moq: "300 pcs / style",
    sampleTime: "4–5 days",
    image: "/images/cat-cardigans.jpg",
    summary:
      "Lofty brushed-surface cardigan with dropped shoulders and deep patch pockets for contemporary womenswear lines.",
    details: [
      "Controlled teazel brushing for soft halo without excessive shedding",
      "Reinforced double-layer patch pockets",
      "Clean rib trim holding shape over repeated wear",
      "Lightweight warmth ratio for transitional outerwear",
    ],
    customizations: [
      "Mohair/silk or brushed cotton-blend alternatives",
      "Custom dyed matching resin or horn buttons",
      "Private-label garment bags available",
    ],
    featured: false,
  },
  {
    slug: "organic-cotton-quarter-zip",
    code: "KL-SW-128",
    name: "Heavyweight Cotton Quarter-Zip",
    category: "sweaters",
    categoryLabel: "Sweaters",
    gender: "Men",
    gauge: "9G",
    yarn: "100% Combed Organic Cotton",
    yarnFilter: "Cotton Blend",
    weight: "520g (Size L)",
    moq: "300 pcs / style",
    sampleTime: "3–5 days",
    image: "/images/cat-sweaters.jpg",
    summary:
      "Year-round structured Milano-stitch quarter-zip engineered for corporate apparel, menswear, and resort brands.",
    details: [
      "Dense 9G Milano stitch resists kneeing and bagging",
      "YKK brushed-metal or custom branded zipper pull",
      "High stand collar that holds upright structure",
      "Breathable natural fiber suitable for spring/fall",
    ],
    customizations: [
      "Custom logo zipper puller and collar tipping",
      "Available in cotton-cashmere or merino-cotton blends",
      "Chest embroidery or tonal woven badge",
    ],
    featured: false,
  },
  {
    slug: "pure-cashmere-everyday-crew",
    code: "KL-CS-501",
    name: "Pure Cashmere 2-Ply Crewneck",
    category: "cashmere",
    categoryLabel: "Cashmere Collection",
    gender: "Women",
    gauge: "12G",
    yarn: "100% Grade-A Cashmere (15.5μm, 2/26NM)",
    yarnFilter: "Cashmere",
    weight: "255g (Size S)",
    moq: "200 pcs / style",
    sampleTime: "3–5 days",
    image: "/images/hero-knitwear.jpg",
    summary:
      "Signature wardrobe staple knitted from 2-ply Grade-A cashmere for exceptional softness, drape, and longevity.",
    details: [
      "Tightly spun 2/26NM yarn minimizes pilling over time",
      "Single-thread seamless shoulder linking",
      "Signature soft-water wash for cloud-like hand feel",
      "Zero-twist neck rib for clean, modern framing",
    ],
    customizations: [
      "Over 60 stock yarn colors for fast sampling",
      "Custom lab-dipping for brand-exclusive palettes",
      "Luxury rigid gift boxes and tissue wrapping",
    ],
    featured: true,
  },
];
