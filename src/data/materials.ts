export interface MaterialInfo {
  id: string;
  name: string;
  origin: string;
  micronOrSpec: string;
  bestGauges: string;
  season: string;
  characteristics: string[];
  idealFor: string;
  swatchColor: string;
}

export const materials: MaterialInfo[] = [
  {
    id: "cotton",
    name: "Dyed Cotton Yarns",
    origin: "Imported from China",
    micronOrSpec: "20/2, 32/2, 40/2 counts",
    bestGauges: "5G, 7G, 9G, 12G, 14G",
    season: "SS / All-Season",
    characteristics: [
      "Softex's core specialty — breathable, durable, and AZO-free",
      "Formaldehyde-free dyeing with crisp jacquard & intarsia definition",
      "OEKO-TEX® Standard yarns available on request",
    ],
    idealFor: "Fine-gauge crewnecks, intarsia sweaters, cardigans, and SS knits.",
    swatchColor: "#D6D2C9",
  },
  {
    id: "fancy-yarns",
    name: "Fancy & Novelty Yarns",
    origin: "Taiwan & China",
    micronOrSpec: "Textured, slub & specialty plies",
    bestGauges: "5G, 7G, 9G, 12G",
    season: "AW / Seasonal",
    characteristics: [
      "Curated seasonal textures sourced from Taiwan & China mills",
      "In-house sample technician library for rapid buyer selection",
      "AZO- and formaldehyde-free compliance across lots",
    ],
    idealFor: "Statement sweaters, holiday jacquards, and fashion knitwear.",
    swatchColor: "#C8B8A2",
  },
  {
    id: "viscose-nylon",
    name: "Viscose & Nylon Blends",
    origin: "Global Partner Mills",
    micronOrSpec: "Smooth fine-gauge blends",
    bestGauges: "9G, 12G, 14G",
    season: "All-Season",
    characteristics: [
      "Silky drape, clean surface luster, and shape retention",
      "Lightweight hand feel ideal for European high-street programs",
      "Pairs smoothly with embroidery and appliqué trims",
    ],
    idealFor: "Fine-gauge pullovers, fitted cardigans, and ribbed knit dresses.",
    swatchColor: "#E8DFD1",
  },
  {
    id: "alpaca-angora",
    name: "Angora & Alpaca Blends",
    origin: "Global Partner Mills",
    micronOrSpec: "Soft brushed & lofty blends",
    bestGauges: "5G, 7G, 9G",
    season: "AW",
    characteristics: [
      "Warm, soft brushed halo with refined surface depth",
      "Engineered with nylon/cotton cores for long-term stability",
      "Controlled washing for consistent bulk hand feel",
    ],
    idealFor: "Autumn/winter cardigans, cozy pullovers, and boutique knits.",
    swatchColor: "#A6988B",
  },
  {
    id: "organic-gots",
    name: "Organic Cotton (GOTS / OCS)",
    origin: "Certified Partner Mills",
    micronOrSpec: "GOTS v7.0 & OCS v3.0 scope",
    bestGauges: "7G, 9G, 12G, 14G",
    season: "SS / All-Season",
    characteristics: [
      "Verified under Bureau Veritas GOTS v7.0 & OCS v3.0 certificates",
      "Covers knitting, manufacturing, and in-house washing",
      "Supports European brand sustainability mandates",
    ],
    idealFor: "Eco-conscious menswear, womenswear, and retail staple lines.",
    swatchColor: "#8E7B68",
  },
  {
    id: "recycled-grs",
    name: "Recycled Blends (GRS / RCS)",
    origin: "Certified Partner Mills",
    micronOrSpec: "GRS v4.0 & RCS v2.0 scope",
    bestGauges: "5G, 7G, 12G",
    season: "All-Season",
    characteristics: [
      "Certified for Men's, Women's, and Children's apparel",
      "Audited under Bureau Veritas GRS v4.0 & RCS v2.0 standards",
      "Consistent colorfastness and bulk durability",
    ],
    idealFor: "Recycled cotton/polyester knitwear programs and global brands.",
    swatchColor: "#6B766A",
  },
];
