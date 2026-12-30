export const siteConfig = {
  name: "SOFTEX",
  legalName: "Softex Sweater Industries (Pvt.) Ltd.",
  tagline: "Fine-Gauge, Intarsia & Jacquard Sweater Manufacturer",
  description:
    "Established in 1994 in Dhaka EPZ, Bangladesh. Softex Sweater Industries (Pvt.) Ltd. specializes in fine-gauge, intarsia, and jacquard sweaters for leading global apparel brands.",
  url: "https://www.softexsweater.com",
  email: "rezwan@softexsweater.com",
  contactPerson: "Mr. Md Rezwan Selim, Managing Director",
  whatsapp: "", // Add official WhatsApp number (e.g. "+88017XXXXXXXX") to enable floating button
  whatsappDisplay: "",
  phone: "+880 2-58814816, 58814818",
  fax: "+880 2-9895205",
  address:
    "Suit B&C, Level 6, Concord I-K Tower, Plot 2, Block CEN (A), North Avenue, Gulshan 2, Dhaka 1212, Bangladesh",
  factoryAddress:
    "Plot # 165-166, Dhaka EPZ (Extension Area), Ganakbari, Savar, Dhaka-1349, Bangladesh",
  videoUrl: "https://www.youtube.com/embed/jVna6I9T1U4",
  businessHours: "Sat–Thu, 09:00–18:00 (BST / GMT+6)",
  stats: [
    { value: "1994", label: "Established", detail: "Automated knitting since 2012" },
    { value: "850+", label: "Staff & Workers", detail: "80+ supervisors & managers" },
    { value: "255,000", label: "Pieces / Month", detail: "Total facility production capacity" },
    { value: "AQL 1.5", label: "Quality Standard", detail: "Independent 20-person QA team" },
  ],
  machineDistribution: [
    {
      gauge: "9G / 12G / 14G",
      machines: 120,
      type: "Jacquard & Intarsia",
      monthlyCapacity: "70,000",
    },
    {
      gauge: "5G / 7G",
      machines: 72,
      type: "Jacquard",
      monthlyCapacity: "55,000",
    },
  ],
  machineTotals: {
    machines: 192,
    monthlyCapacity: "125,000",
  },
  leadTimes: {
    sampleSweater: "3–5 days (stock yarn)",
    sampleAccessory: "5–7 days",
    bulkProduction: "Confirmed per style & gauge",
  },
  incoterms: ["FOB", "CIF", "EXW", "DDP"],
  facilityArea: "Dhaka EPZ (Extension Area)",
  gauges: ["5G", "7G", "9G", "12G", "14G"],
  clients: [
    "Peek & Cloppenburg",
    "PROMOD",
    "DISTRICENTRE",
    "TAROCASH",
    "TEX-EBO",
    "OMNIBRAND",
    "EUROPETEX",
  ],
  missionPillars: [
    {
      title: "Products",
      text: "Continuously innovate, integrate, and respond to emerging industry trends—delivering sophisticated sweater manufacturing with an optimum price-performance ratio.",
    },
    {
      title: "Finances",
      text: "Passion and commitment to customers, partners, and technology enable profitable, sound growth and long-term value for customers, suppliers, and employees.",
    },
    {
      title: "Social Commitment",
      text: "Social compliance is at the heart of our ethics and corporate vision. We take active responsibility for our workers, their communities, and the Softex family.",
    },
  ],
  factoryGallery: [
    { src: "/images/factory/plant.jpg", caption: "Factory Plant — Dhaka EPZ (Extension Area), Savar" },
    { src: "/images/factory/knitting.png", caption: "Computerized Knitting Section (Germany & China)" },
    { src: "/images/factory/linking.png", caption: "Linking Section" },
    { src: "/images/factory/washing.png", caption: "In-House Laundry & Washing Section" },
    { src: "/images/factory/metal-detection.png", caption: "LOCK Needle & Metal Detection" },
    { src: "/images/factory/trimming.jpg", caption: "Trimming & Finishing Section" },
  ],
  social: {
    linkedin: "#",
    instagram: "#",
  },
};

export const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "OEM / ODM" },
  { href: "/factory", label: "Factory" },
  { href: "/materials", label: "Materials" },
  { href: "/team", label: "Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export const productionStages = [
  {
    step: "01",
    title: "Buyer Spec & Sample Review",
    description:
      "Softex develops styles from buyer tech packs or inquiries, plus seasonal in-house yarn and style programs crafted by our sample technician team.",
  },
  {
    step: "02",
    title: "Yarn Sourcing & Dyeing",
    description:
      "AZO- and formaldehyde-free dyed cotton yarns (20/2, 32/2, 40/2) and fancy yarns imported from Taiwan and China, with OEKO-TEX® options on request.",
  },
  {
    step: "03",
    title: "Computerized Flat Knitting",
    description:
      "High-tech German and Chinese computerized flat knitting machines covering 5G–14G specializing in fine-gauge, intarsia, and jacquard sweaters.",
  },
  {
    step: "04",
    title: "Linking, Trims & Embroidery",
    description:
      "Precision panel linking paired with hand and machine embroidery, appliqué, fancy badges, lock-stitch buttonholes, and custom zipper pullers.",
  },
  {
    step: "05",
    title: "Washing, Safety & AQL 1.5 QC",
    description:
      "In-house laundry washing, SAFQ button pull testing (70N adult / 90N children), strict broken-needle logs, LOCK needle detection, and AQL 1.5 audits.",
  },
  {
    step: "06",
    title: "Private Label Packing & Export",
    description:
      "Finished garments are inspected, packed, and loaded onto trucks for reliable on-time export to Europe and global markets.",
  },
];

export const qualityCheckpoints = [
  {
    title: "Independent 20-Person QA Team",
    detail:
      "Our Quality Assurance Department operates independently of factory production controls, acting as an unbiased auditor at every section.",
  },
  {
    title: "AQL 1.5 Audit Standard",
    detail:
      "Dedicated audit stations inspect quality from yarn arrival through knitting, linking, washing, finishing, and final truck loading.",
  },
  {
    title: "SAFQ Button Strength Testing",
    detail:
      "Button attachments are tested to 70 Newton (adult) and 90 Newton (children's) standards using lock-stitch machines for maximum safety.",
  },
  {
    title: "Strict Needle Policy & Metal Detection",
    detail:
      "Daily logs account for every broken needle in production, and every finished garment passes through a LOCK needle detector before packing.",
  },
];

export const certifications = [
  {
    code: "GRS v4.0",
    title: "Global Recycled Standard",
    note: "Bureau Veritas Scope Certificate BVC-TE-00044702-GRS-2503-00000044-V1.0 · Men's, Women's & Children's apparel.",
  },
  {
    code: "GOTS v7.0",
    title: "Global Organic Textile Standard",
    note: "Bureau Veritas Scope Certificate BVC-GOTS-BVBD0068-GOTS-2504-00000006-V1.0 · Knitting, manufacturing & washing.",
  },
  {
    code: "OCS v3.0",
    title: "Organic Content Standard",
    note: "Bureau Veritas Scope Certificate BVC-TE-00044702-OCS-2503-00000010-V1.0 · Men's & Women's apparel.",
  },
  {
    code: "RCS v2.0",
    title: "Recycled Claim Standard",
    note: "Bureau Veritas Scope Certificate BVC-TE-00044702-RCS-2503-00000029-V1.0 · Men's, Women's & Children's apparel.",
  },
  {
    code: "ACCORD",
    title: "Fire & Building Safety Recognition",
    note: "Accord Letter of Recognition for Softex Sweaters (#9329), confirming completion of fire, electrical & structural remediation.",
  },
];

export const workplaceHighlights = [
  {
    title: "Building & Fire Safety",
    detail:
      "Clearly marked, outward-opening emergency exits kept clear at all times, displayed evacuation plans, fire extinguishers, and regular fire drills.",
  },
  {
    title: "On-Site Medical Center",
    detail:
      "Full staff access to 3 on-duty medical doctors, a well-stocked medical dispensary, and professionally trained First Aid emergency teams.",
  },
  {
    title: "Zero-Tolerance Child Labor Policy",
    detail:
      "Strict compliance with UN Convention on the Rights of the Child (Article 32.1) and ILO Convention No. 138, plus major global buyer codes.",
  },
  {
    title: "Continuous In-House Training",
    detail:
      "Ongoing training by specialists on fire safety, skill enhancement, social accountability, health, hygiene, and compliance standards.",
  },
];
