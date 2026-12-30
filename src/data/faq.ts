export interface FaqItem {
  category: "Orders & MOQ" | "Sampling & Design" | "Production & Quality" | "Shipping & Payment";
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    category: "Orders & MOQ",
    question: "What is your standard Minimum Order Quantity (MOQ)?",
    answer:
      "Our standard MOQ for custom OEM/ODM production is 300 pieces per style. For select pure cashmere styles or stock-yarn programs, we can sometimes support lower trial quantities starting at 200 pieces—share your target breakdown in the RFQ form so our team can confirm.",
  },
  {
    category: "Orders & MOQ",
    question: "Do you sell ready-made wholesale stock, or are you build-to-order?",
    answer:
      "We operate primarily as a factory-direct build-to-order manufacturer. Every style shown in our online catalog serves as a reference silhouette that we customize to your brand's yarn composition, color palette, sizing, labels, and packaging.",
  },
  {
    category: "Orders & MOQ",
    question: "What should I include to get an accurate quotation?",
    answer:
      "Please share reference photos or a tech pack, estimated quantity per style and color, preferred yarn composition (or target price point), size range (e.g., XS–XXL), custom label/packaging requirements, destination port or country, and your target delivery window.",
  },
  {
    category: "Sampling & Design",
    question: "How long does sample development take?",
    answer:
      "Standard sweater and cardigan prototype samples take 3–5 days when using available stock yarn colors. Complex patterns, custom dyed yarns, or coordinated hat and scarf sets typically take 5–7 days.",
  },
  {
    category: "Sampling & Design",
    question: "Can I develop styles without a formal tech pack?",
    answer:
      "Yes. While tech packs speed up development, we regularly work from reference photos, hand sketches, garment measurements, or physical sample garments sent to our Gazipur, Dhaka facility. Our pattern team translates them into production specs for your approval.",
  },
  {
    category: "Sampling & Design",
    question: "Are sample fees refundable?",
    answer:
      "Prototype samples carry a nominal development fee to cover yarn setup, machine programming, and express courier. Sample fees are credited back toward your bulk order once production meets the agreed MOQ.",
  },
  {
    category: "Production & Quality",
    question: "What gauges and knit structures do your machines support?",
    answer:
      "Our factory runs over 400 computerized flat knitting machines covering gauges from 3G (chunky) up to 18G (ultra-fine), supporting plain jersey, fisherman rib, Aran cables, jacquard, intarsia, pointelle, and Milano structures.",
  },
  {
    category: "Production & Quality",
    question: "What is your bulk production lead time?",
    answer:
      "Bulk manufacturing typically takes 25–40 days after final pre-production (PP) sample approval, yarn confirmation, and deposit receipt. Peak autumn/winter windows (July–October) may require earlier booking.",
  },
  {
    category: "Production & Quality",
    question: "How do you handle quality control?",
    answer:
      "We run four inspection gates: incoming yarn checks, in-line panel inspections during knitting, post-wash measurement audits, and final AQL 2.5/4.0 light-box inspection with needle detection prior to export packing.",
  },
  {
    category: "Shipping & Payment",
    question: "Which shipping terms (Incoterms) do you support?",
    answer:
      "We support FOB, CIF, EXW, and DDP shipping terms via sea freight, air freight, or express courier depending on order volume, urgency, and destination country.",
  },
  {
    category: "Shipping & Payment",
    question: "What are your standard payment terms?",
    answer:
      "Standard terms for new custom orders are 30% deposit upon order confirmation and 70% balance prior to shipment (or against copy of Bill of Lading for established accounts), confirmed clearly in your proforma invoice.",
  },
  {
    category: "Shipping & Payment",
    question: "Do you offer private-label branding and custom packaging?",
    answer:
      "Yes. We coordinate woven main labels, size tabs, care/composition labels, custom hangtags, embossed buttons, individual recycled polybags, barcode stickers, and marked export cartons.",
  },
];
