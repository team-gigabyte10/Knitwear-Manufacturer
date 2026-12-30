import type { FaqItem } from "./faq";

export interface ReferenceStyleCard {
  code: string;
  name: string;
  gauge: string;
  yarn: string;
  image: string;
  slug?: string;
}

export interface ProductionOverviewRow {
  label: string;
  value: string;
}

export interface QuotationChecklist {
  heading: string;
  intro: string;
  items: { title: string; detail: string }[];
}

export interface ManufacturerPageData {
  slug: string;
  title: string;
  kicker: string;
  seoTitle: string;
  seoDescription: string;
  heroIntro: string;
  heroImage: string;
  gauges: string;
  referenceStyles: ReferenceStyleCard[];
  productionOverview: ProductionOverviewRow[];
  quotationChecklist: QuotationChecklist;
  capabilities: string[];
  yarnsAndTrims: string[];
  faqs: FaqItem[];
}

export const manufacturerPages: ManufacturerPageData[] = [
  {
    slug: "womens-sweater-manufacturer",
    title: "Women's Sweater Manufacturer",
    kicker: "OEM & ODM · Dhaka EPZ, Bangladesh",
    seoTitle: "Women's Sweater Manufacturer | Private Label & OEM",
    seoDescription:
      "Softex Sweater Industries manufactures fine-gauge, intarsia, cable-knit, and jacquard women's sweaters in Bangladesh with AQL 1.5 QA and GRS/GOTS/OCS/RCS certification.",
    heroIntro:
      "Partner with Softex for private-label women's pullovers, cable knits, fine-gauge crewnecks, and seasonal jacquard sweaters produced on computerized German and Chinese flat knitting machines.",
    heroImage: "/images/cat-sweaters.jpg",
    gauges: "5G–14G",
    referenceStyles: [
      {
        code: "W01",
        name: "Cable-Knit Sweater",
        gauge: "7G",
        yarn: "Dyed Cotton / Blend",
        image: "/images/cat-sweaters.jpg",
        slug: "fisherman-rib-crewneck",
      },
      {
        code: "W02",
        name: "Cable-Knit Pullover",
        gauge: "9G",
        yarn: "Cotton / Viscose Blend",
        image: "/images/hero-knitwear.jpg",
        slug: "pure-cashmere-everyday-crew",
      },
      {
        code: "W03",
        name: "Chunky Cable-Knit Sweater",
        gauge: "5G",
        yarn: "Fancy / Angora-Alpaca Blend",
        image: "/images/cat-dresses.jpg",
        slug: "ribbed-merino-midi-dress",
      },
    ],
    productionOverview: [
      { label: "Development sources", value: "Tech pack, physical sample, or clear front/back reference images" },
      { label: "Supported gauges", value: "5G–14G computerized Jacquard & Intarsia (192 machines)" },
      { label: "Core yarns", value: "20/2, 32/2, 40/2 dyed cotton (AZO-free) & fancy Taiwan/China yarns" },
      { label: "Branding & trims", value: "Embroidery, appliqué, fancy badges, woven main & care labels" },
      { label: "Sample lead time", value: "3–5 days (subject to yarn availability & stitch complexity)" },
      { label: "Quality standard", value: "Independent 20-person QA (AQL 1.5) & LOCK needle detector" },
    ],
    quotationChecklist: {
      heading: "What to send for a women's sweater quotation",
      intro: "Include these details in your brief so our merchandising team can prepare accurate FOB costing:",
      items: [
        { title: "Reference material", detail: "Tech pack, physical sample, or clear front/side/back photos with key measurements." },
        { title: "Order quantities", detail: "Total quantity broken down by style, color, and size range (e.g., XS–XL)." },
        { title: "Yarn & gauge specs", detail: "Preferred yarn composition, count, color shades, and target garment weight." },
        { title: "Trims & branding", detail: "Embroidery, appliqué, badges, woven main/care labels, and hangtag artwork." },
        { title: "Logistics & target", detail: "Packing specs, target price point, destination country, and required delivery date." },
      ],
    },
    capabilities: [
      "Fine-gauge 9/12/14G Jacquard & Intarsia (120 machines)",
      "Mid & chunky 5/7G Jacquard & cable structures (72 machines)",
      "Crewnecks, mock-necks, V-necks, turtlenecks & drop shoulders",
      "Consistent post-wash shrinkage control & hand feel",
    ],
    yarnsAndTrims: [
      "Dyed cotton yarns in 20/2, 32/2, 40/2 counts (AZO-free)",
      "Imported fancy yarns from Taiwan & China, plus nylon/viscose/alpaca",
      "Hand & machine embroidery, appliqué & decorative badges",
      "Custom woven main labels, care labels & export polybags",
    ],
    faqs: [
      {
        category: "Sampling & Design",
        question: "Can Softex develop women's sweater samples from a photo or tech pack?",
        answer:
          "Yes. Send a tech pack, reference photo, sketch, or physical sample—our in-house sample technician team translates it into a computerized knitting program with yarn and gauge matched to your target price.",
      },
      {
        category: "Production & Quality",
        question: "How are women's sweaters inspected before shipment?",
        answer:
          "Every section has an audit station run by our independent 20-person QA team under an AQL 1.5 standard, followed by broken-needle verification and 100% LOCK needle detection prior to packing.",
      },
      {
        category: "Orders & MOQ",
        question: "What sustainable certifications apply to women's sweaters?",
        answer:
          "Softex holds Bureau Veritas Scope Certificates for GRS v4.0, GOTS v7.0, OCS v3.0, and RCS v2.0 covering women's apparel knitting, manufacturing, and washing.",
      },
    ],
  },
  {
    slug: "mens-knitwear-manufacturer",
    title: "Men's Knitwear Manufacturer",
    kicker: "OEM & ODM · Dhaka EPZ, Bangladesh",
    seoTitle: "Men's Knitwear Manufacturer | Sweaters & Quarter-Zips",
    seoDescription:
      "Factory-direct men's knitwear manufacturing in Bangladesh — turtlenecks, quarter-zips, color-block cables, and fine-gauge cotton sweaters with AQL 1.5 QA.",
    heroIntro:
      "Reliable bulk manufacturing for men's turtlenecks, quarter-zips, Milano knits, and color-block cable sweaters—engineered for leading European and international retail brands.",
    heroImage: "/images/hero-knitwear.jpg",
    gauges: "5G–14G",
    referenceStyles: [
      {
        code: "M01",
        name: "Turtleneck Sweater",
        gauge: "12G",
        yarn: "32/2 Combed Cotton / Blend",
        image: "/images/cat-sweaters.jpg",
        slug: "fisherman-rib-crewneck",
      },
      {
        code: "M02",
        name: "Quarter-Zip Sweater",
        gauge: "9G",
        yarn: "20/2 Structured Cotton",
        image: "/images/hero-knitwear.jpg",
        slug: "organic-cotton-quarter-zip",
      },
      {
        code: "M03",
        name: "Color-Block Cable Sweater",
        gauge: "7G",
        yarn: "Dyed Cotton / Fancy Blend",
        image: "/images/cat-cardigans.jpg",
        slug: "heritage-cable-knit-pullover",
      },
    ],
    productionOverview: [
      { label: "Development sources", value: "Tech pack, physical sample, or clear style reference images" },
      { label: "Supported gauges", value: "5G–14G Jacquard, Intarsia, Milano & cable structures" },
      { label: "Core yarns", value: "20/2, 32/2, 40/2 dyed cotton & cotton/blend counts (AZO-free)" },
      { label: "Hardware & trims", value: "Fancy/branded zipper pullers, collar tipping, embroidery & badges" },
      { label: "Sample lead time", value: "3–5 days (stock yarn availability permitting)" },
      { label: "Quality standard", value: "Independent 20-person QA (AQL 1.5) & LOCK needle detector" },
    ],
    quotationChecklist: {
      heading: "What to send for a men's knitwear quotation",
      intro: "Share these key specs for fast, accurate costing from our merchandising desk:",
      items: [
        { title: "Reference material", detail: "Tech pack, garment sample, or clear photos with fit and measurement chart." },
        { title: "Order quantities", detail: "Quantities per style and color, plus size grading (e.g., S–XXL or S–3XL)." },
        { title: "Yarn & gauge specs", detail: "Cotton count or blend ratio, Pantone color codes, and target weight per piece." },
        { title: "Zippers & branding", detail: "Zipper finish/puller specs, embroidery, badges, neck tape, and care labels." },
        { title: "Logistics & target", detail: "Packaging needs, target FOB price, destination port, and delivery window." },
      ],
    },
    capabilities: [
      "Turtlenecks, crewnecks, V-necks, polos & quarter-zips",
      "Color-block intarsia, structured Milano & Aran cables",
      "Reinforced shoulder linking for repeat-wear durability",
      "Size grading from S–3XL with tight post-wash tolerances",
    ],
    yarnsAndTrims: [
      "20/2, 32/2, 40/2 dyed cotton yarns (AZO- & formaldehyde-free)",
      "Custom metal/resin zipper pullers & collar tipping",
      "Woven/embroidered chest badges & private-label neck tapes",
      "OEKO-TEX®, GRS, GOTS, OCS & RCS yarn options available",
    ],
    faqs: [
      {
        category: "Orders & MOQ",
        question: "What zipper and trim standards do you use for men's quarter-zips?",
        answer:
          "Softex coordinates fancy and branded zipper pullers, lock-stitch attachments, and reinforced placket construction—tested for smooth operation and durability before export.",
      },
      {
        category: "Production & Quality",
        question: "Can you handle large men's knitwear retail programs?",
        answer:
          "Yes. With 850+ staff, 192 computerized flat knitting machines (5G–14G), and 255,000 pcs/month total capacity, Softex regularly supplies major European buyers on tight seasonal schedules.",
      },
      {
        category: "Sampling & Design",
        question: "Do you offer stock yarn shades for faster men's sampling?",
        answer:
          "Our in-house sample technician team maintains seasonal yarn and stitch programs so buyers can approve colors and weights quickly before moving into bulk dyeing.",
      },
    ],
  },
  {
    slug: "cardigan-manufacturer",
    title: "Custom Cardigan Manufacturer",
    kicker: "OEM & ODM · Dhaka EPZ, Bangladesh",
    seoTitle: "Custom Cardigan Manufacturer | Women's & Men's Ranges",
    seoDescription:
      "Custom cardigan manufacturing in Bangladesh with SAFQ 70N/90N button pull testing, lock-stitch buttonholes, fine-gauge & chunky jacquard/intarsia options.",
    heroIntro:
      "Develop button-front, V-neck, cropped, relaxed, and shawl-collar cardigans with lock-stitch buttonholes and SAFQ-tested button strength built for retail safety.",
    heroImage: "/images/cat-cardigans.jpg",
    gauges: "5G–14G",
    referenceStyles: [
      {
        code: "C01",
        name: "Horn-Button Merino Cardigan",
        gauge: "12G",
        yarn: "Fine Cotton / Merino Blend",
        image: "/images/cat-cardigans.jpg",
        slug: "merino-horn-button-cardigan",
      },
      {
        code: "C02",
        name: "Relaxed Brushed Cardigan",
        gauge: "5G",
        yarn: "Alpaca / Angora Fancy Blend",
        image: "/images/hero-knitwear.jpg",
        slug: "brushed-alpaca-cardigan",
      },
      {
        code: "C03",
        name: "Jacquard Knit Cardigan",
        gauge: "7G",
        yarn: "32/2 Dyed Cotton / Blend",
        image: "/images/cat-sweaters.jpg",
        slug: "merino-horn-button-cardigan",
      },
    ],
    productionOverview: [
      { label: "Development sources", value: "Tech pack, physical sample, or clear front/back garment images" },
      { label: "Supported gauges", value: "5G–14G plain, rib, jacquard, intarsia & brushed styles" },
      { label: "Button safety", value: "Lock-stitch buttonholes · SAFQ 70N (adult) / 90N (children's)" },
      { label: "Branding & trims", value: "Horn/corozo/logo buttons, embroidery, appliqué & woven labels" },
      { label: "Sample lead time", value: "3–5 days (subject to yarn & button sourcing)" },
      { label: "Quality standard", value: "Independent 20-person QA (AQL 1.5) & LOCK needle detector" },
    ],
    quotationChecklist: {
      heading: "What to send for a cardigan quotation",
      intro: "Provide the details below so we can quote yarn, button trim, and safety testing accurately:",
      items: [
        { title: "Reference material", detail: "Tech pack, sample cardigan, or photos showing placket, pockets, and silhouette." },
        { title: "Order quantities", detail: "Quantity by style, colorway, and size run (adult or children's range)." },
        { title: "Yarn specifications", detail: "Fiber composition, count, color references, and target garment weight." },
        { title: "Button & trim specs", detail: "Button type/size/color, spare button requirements, embroidery, and label placement." },
        { title: "Logistics & target", detail: "Individual packing needs, target price, destination, and required arrival date." },
      ],
    },
    capabilities: [
      "Tubular reinforced plackets that prevent curling",
      "Lock-stitch machines for every buttonhole & button attachment",
      "SAFQ button pull testing: 70N (adult) / 90N (children's)",
      "Pocket construction, shawl collars, belted & boxy silhouettes",
    ],
    yarnsAndTrims: [
      "Custom horn, corozo, resin, or engraved logo buttons",
      "Hand & machine embroidery, appliqué & custom badges",
      "AZO-free dyed cotton, viscose, nylon, angora & alpaca blends",
      "100% LOCK needle detector scan prior to carton packing",
    ],
    faqs: [
      {
        category: "Production & Quality",
        question: "How do you guarantee cardigan buttons stay securely attached?",
        answer:
          "All buttonholes and attachments use lock-stitch machines, and production lots are tested on SAFQ pull-testing equipment to 70 Newton (adult) and 90 Newton (children's) safety standards.",
      },
      {
        category: "Sampling & Design",
        question: "Can Softex match custom button colors and finishes?",
        answer:
          "Yes. We source custom-dyed resin, horn-effect, corozo, or metallic buttons and coordinate spare button bags packed inside each garment's care label pouch.",
      },
      {
        category: "Orders & MOQ",
        question: "Can we develop both women's and men's cardigans together?",
        answer:
          "Absolutely. Many buyers run coordinated multi-gender cardigan programs sharing the same core yarn dye lot for cost efficiency and color consistency.",
      },
    ],
  },
  {
    slug: "custom-beanie-manufacturer",
    title: "Custom Beanie Manufacturer",
    kicker: "OEM & ODM · Dhaka EPZ, Bangladesh",
    seoTitle: "Custom Beanie Manufacturer | Private Label Knit Hats",
    seoDescription:
      "Private-label beanie and knitted hat manufacturing in Bangladesh — ribbed cuffs, jacquard patterns, embroidery, woven patches, and AQL 1.5 quality checks.",
    heroIntro:
      "Produce custom ribbed cuff beanies, jacquard logo hats, and cozy brushed winter caps developed from your tech pack, artwork, or reference sample.",
    heroImage: "/images/cat-accessories.jpg",
    gauges: "5G–12G",
    referenceStyles: [
      {
        code: "B01",
        name: "Fisherman Rib Beanie",
        gauge: "7G",
        yarn: "Dyed Cotton / Wool Blend",
        image: "/images/cat-accessories.jpg",
        slug: "cashmere-beanie-scarf-set",
      },
      {
        code: "B02",
        name: "Double-Cuff Cotton Beanie",
        gauge: "9G",
        yarn: "20/2 Combed Cotton",
        image: "/images/cat-sweaters.jpg",
        slug: "cashmere-beanie-scarf-set",
      },
      {
        code: "B03",
        name: "Jacquard Knit Beanie",
        gauge: "12G",
        yarn: "Soft Cotton / Acrylic Blend",
        image: "/images/hero-knitwear.jpg",
        slug: "cashmere-beanie-scarf-set",
      },
    ],
    productionOverview: [
      { label: "Development sources", value: "Physical sample, tech pack, or clear front, side & back reference images" },
      { label: "Branding options", value: "Custom logo embroidery, jacquard knit patterns & woven label/patch placement" },
      { label: "Customization", value: "Yarn composition, Pantone colors, dimensions/sizing & private-label packaging" },
      { label: "Supported gauges", value: "5G–12G computerized flat knitting" },
      { label: "Sampling timeline", value: "Approximately 5–7 days (depending on yarn availability & artwork)" },
      { label: "Quality standard", value: "Independent 20-person QA (AQL 1.5) & LOCK needle detector" },
    ],
    quotationChecklist: {
      heading: "What to send for a beanie quotation",
      intro: "To secure a clear and accurate production quotation, please include the following in your brief:",
      items: [
        {
          title: "Reference material",
          detail: "A physical sample, tech pack, or clear images—including flat width, total height, and folded-cuff depth if cuffed.",
        },
        {
          title: "Order quantities",
          detail: "Total quantity broken down by style and color, alongside intended wearer size or fit (adult / youth / unisex).",
        },
        {
          title: "Yarn specifications",
          detail: "Preferred yarn composition, Pantone color shades, and target garment weight (if known).",
        },
        {
          title: "Branding details",
          detail: "Logo artwork, branding method (embroidery, jacquard, or woven patch/label), dimensions, and exact placement.",
        },
        {
          title: "Logistics & targets",
          detail: "Label and packaging requirements, target price, destination country, and required arrival date.",
        },
      ],
    },
    capabilities: [
      "Clean 6-dart & 4-dart crown shaping for consistent head fit",
      "Single- and double-turn ribbed cuffs with reliable stretch recovery",
      "All-over jacquard artwork, striping & multi-color patterning",
      "Coordinated dye lots matched with matching sweater or scarf lines",
    ],
    yarnsAndTrims: [
      "Embroidery, woven front patches & custom faux-leather badges",
      "AZO- & formaldehyde-free dyed yarns; OEKO-TEX® on request",
      "Individual hangtags, barcode stickers & recycled polybag packing",
      "GRS / RCS recycled fiber certification supported",
    ],
    faqs: [
      {
        category: "Sampling & Design",
        question: "Can I add woven patches or 3D embroidery to custom beanies?",
        answer:
          "Yes. Softex handles hand and machine embroidery, custom appliqué, and fancy badges integrated cleanly into the cuff before final inspection.",
      },
      {
        category: "Production & Quality",
        question: "Are beanie accessories inspected under the same safety standards?",
        answer:
          "Yes. All accessories pass our independent QA audit stations (AQL 1.5), strict needle accountability policy, and LOCK needle detector before packing.",
      },
      {
        category: "Orders & MOQ",
        question: "Can beanies be matched to our sweater collection colors?",
        answer:
          "Yes. Running matching yarn lots lets you launch coordinated knitwear + beanie capsules with identical Pantone shade accuracy.",
      },
    ],
  },
  {
    slug: "knitwear-accessories-manufacturer",
    title: "Knitted Hat & Scarf Manufacturer",
    kicker: "OEM & ODM · Dhaka EPZ, Bangladesh",
    seoTitle: "Knitted Hat & Scarf Manufacturer | Private Label Sets",
    seoDescription:
      "Custom knitted hats, beanies, fringed scarves, and coordinated gift sets manufactured in Bangladesh with AZO-free yarns, custom branding, and AQL 1.5 QA.",
    heroIntro:
      "Launch coordinated winter accessory programs—matching knitted beanies, brushed scarves, and boxed gift sets crafted with the same yarn quality and finishing as our sweaters.",
    heroImage: "/images/cat-accessories.jpg",
    gauges: "5G–12G",
    referenceStyles: [
      {
        code: "A01",
        name: "Ribbed Beanie & Scarf Set",
        gauge: "7G",
        yarn: "Soft Cotton / Cashmere Blend",
        image: "/images/cat-accessories.jpg",
        slug: "cashmere-beanie-scarf-set",
      },
      {
        code: "A02",
        name: "Brushed Fringed Scarf",
        gauge: "5G",
        yarn: "Fancy / Alpaca-Blend Yarn",
        image: "/images/hero-knitwear.jpg",
        slug: "cashmere-beanie-scarf-set",
      },
      {
        code: "A03",
        name: "Jacquard Knit Scarf",
        gauge: "9G",
        yarn: "32/2 Dyed Cotton / Blend",
        image: "/images/cat-cardigans.jpg",
        slug: "cashmere-beanie-scarf-set",
      },
    ],
    productionOverview: [
      { label: "Development sources", value: "Physical sample, tech pack, or clear front/detail reference images" },
      { label: "Product scope", value: "Ribbed/jacquard beanies, fringed & tubular scarves, boxed gift sets" },
      { label: "Branding options", value: "Embroidery, woven labels, belly bands, custom gift boxes & hangtags" },
      { label: "Supported gauges", value: "5G–12G computerized flat knitting (matched dye lots available)" },
      { label: "Sampling timeline", value: "Approximately 5–7 days depending on yarn & finishing" },
      { label: "Quality standard", value: "Independent 20-person QA (AQL 1.5) & LOCK needle detector" },
    ],
    quotationChecklist: {
      heading: "What to send for a hat & scarf quotation",
      intro: "Share these specifications so our team can quote sets or individual pieces accurately:",
      items: [
        { title: "Reference material", detail: "Sample, tech pack, or photos with scarf width/length, fringe spec, and hat dimensions." },
        { title: "Order quantities", detail: "Breakdown by style, color, and whether items are packed individually or as matched sets." },
        { title: "Yarn specifications", detail: "Fiber composition, colorways, brushing preference, and target weight per piece." },
        { title: "Branding & packaging", detail: "Embroidery/label artwork, belly bands, polybags, gift boxes, and barcode labels." },
        { title: "Logistics & targets", detail: "Target FOB price, destination country, and required arrival date." },
      ],
    },
    capabilities: [
      "Matched hat + scarf capsule programs from a single dye lot",
      "Ribbed, cable, waffle, plain jersey & custom jacquard scarves",
      "Clean tubular edges, twisted fringes & soft brushed finishes",
      "Retail gift-box presentation and export-ready carton packing",
    ],
    yarnsAndTrims: [
      "Cotton (20/2, 32/2, 40/2), fancy Taiwan/China yarns & blends",
      "Custom woven labels, care tabs, hangtags & belly bands",
      "Embroidery, appliqué & tonal brand patches",
      "AZO-free, formaldehyde-free & GRS/GOTS/OCS/RCS options",
    ],
    faqs: [
      {
        category: "Sampling & Design",
        question: "How long does it take to sample a coordinated hat and scarf set?",
        answer:
          "Sample development typically takes 5–7 days depending on yarn availability, fringe finishing, and custom badge or embroidery artwork.",
      },
      {
        category: "Shipping & Payment",
        question: "Can Softex pack hat and scarf sets into custom gift boxes?",
        answer:
          "Yes. We support individual polybagging, paper belly bands, custom rigid gift boxes, retail barcodes, and marked export cartons.",
      },
      {
        category: "Production & Quality",
        question: "Are all accessory yarns safe for skin contact?",
        answer:
          "All materials used at Softex are AZO- and formaldehyde-free, with OEKO-TEX® Standard yarns available upon buyer request.",
      },
    ],
  },
];

export function getManufacturerBySlug(slug: string): ManufacturerPageData | undefined {
  return manufacturerPages.find((m) => m.slug === slug);
}
