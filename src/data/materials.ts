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
    id: "cashmere",
    name: "100% Cashmere & Blends",
    origin: "Inner Mongolia",
    micronOrSpec: "15.2–16.0 μm · 2/26NM",
    bestGauges: "7G, 12G, 14G",
    season: "Autumn / Winter",
    characteristics: [
      "Ultra-soft hand feel & high warmth-to-weight ratio",
      "Available in 100% pure or wool/silk blends",
      "Stock dye library for rapid 3–5 day sampling",
    ],
    idealFor: "Luxury crewnecks, scarves, beanies, and fine-gauge dresses.",
    swatchColor: "#E8DFD1",
  },
  {
    id: "merino",
    name: "Extra-Fine Merino Wool",
    origin: "Australia / New Zealand",
    micronOrSpec: "18.5–19.5 μm · 2/30NM, 2/48NM",
    bestGauges: "9G, 12G, 14G, 16G",
    season: "All-Season / AW",
    characteristics: [
      "Breathable, elastic, and gentle against the skin",
      "Naturally odor-resistant with clean stitch definition",
      "RWS-certified and machine-washable options available",
    ],
    idealFor: "Everyday cardigans, layering knits, polos, and ribbed dresses.",
    swatchColor: "#C8B8A2",
  },
  {
    id: "lambswool",
    name: "Lambswool & Shetland Wool",
    origin: "Global Partner Mills",
    micronOrSpec: "21–24 μm · 2/15NM, 2/18NM",
    bestGauges: "3G, 5G, 7G",
    season: "Autumn / Winter",
    characteristics: [
      "Classic lofty texture with crisp cable & rib relief",
      "Durable and warm at accessible wholesale price points",
      "Takes rich heather and melange dye tones beautifully",
    ],
    idealFor: "Fisherman ribs, Aran cables, heritage sweaters, and winter beanies.",
    swatchColor: "#8E7B68",
  },
  {
    id: "alpaca-mohair",
    name: "Alpaca & Mohair Blends",
    origin: "Peru / South Africa (global partner mills)",
    micronOrSpec: "Brushed & looped fancy yarns",
    bestGauges: "3G, 5G, 7G",
    season: "Autumn / Winter",
    characteristics: [
      "Signature airy halo after controlled brushing",
      "Exceptional visual depth and lightweight warmth",
      "Blended with merino & recycled nylon for stability",
    ],
    idealFor: "Relaxed cardigans, statement pullovers, and brushed winter scarves.",
    swatchColor: "#A6988B",
  },
  {
    id: "cotton",
    name: "Combed & Organic Cotton",
    origin: "BCI & Certified Organic Cotton Sources",
    micronOrSpec: "2/28NM, 2/32NM, 2/40NM",
    bestGauges: "7G, 9G, 12G, 14G",
    season: "Spring / Summer & Year-Round",
    characteristics: [
      "Cool, breathable, and hypoallergenic natural hand feel",
      "Sharp structure for Milano, waffle, and shaker stitches",
      "High wash durability for uniforms and casualwear",
    ],
    idealFor: "Quarter-zips, SS polos, open-knit tops, and transitional sweaters.",
    swatchColor: "#D6D2C9",
  },
  {
    id: "recycled",
    name: "Recycled & Eco Blends",
    origin: "GRS-Certified Mills",
    micronOrSpec: "Recycled cashmere, wool & rPET",
    bestGauges: "5G, 7G, 12G",
    season: "Year-Round",
    characteristics: [
      "Supports brand sustainability targets and reporting",
      "Consistent tensile strength and colorfastness",
      "Transaction certificate support upon request",
    ],
    idealFor: "Conscious private-label collections and high-volume retail programs.",
    swatchColor: "#6B766A",
  },
];
