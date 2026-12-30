export interface FaqItem {
  category: "Orders & MOQ" | "Sampling & Design" | "Production & Quality" | "Shipping & Payment";
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    category: "Orders & MOQ",
    question: "Where is Softex Sweater Industries located?",
    answer:
      "Our Head Office is located at Concord I-K Tower, Gulshan 2, Dhaka 1212, Bangladesh. Our manufacturing plant is situated in Dhaka EPZ (Extension Area), Plot # 165-166, Ganakbari, Savar, Dhaka-1349, Bangladesh.",
  },
  {
    category: "Orders & MOQ",
    question: "What is your monthly production capacity?",
    answer:
      "Softex's total facility capacity is approximately 255,000 pieces per month, including in-house laundry washing and finishing. Our computerized gauge-wise section covers 120 Jacquard & Intarsia machines (9/12/14G, 70,000 pcs/month) and 72 Jacquard machines (5/7G, 55,000 pcs/month).",
  },
  {
    category: "Orders & MOQ",
    question: "What should I include to get an accurate quotation?",
    answer:
      "Please share style codes or reference photos/tech packs, quantity breakdown per style, preferred yarn composition (e.g., 20/2, 32/2, 40/2 cotton or fancy blends), size range, colorways, trim/label needs, destination country, and target delivery date.",
  },
  {
    category: "Sampling & Design",
    question: "Can Softex develop samples from buyer specs or in-house yarn programs?",
    answer:
      "Yes. Softex develops prototype samples directly from buyer inquiries, specs, and yarn requirements. Our dedicated sample technician team also develops seasonal styles and yarn qualities that buyers frequently adopt into their collections.",
  },
  {
    category: "Sampling & Design",
    question: "What trims and value-added embellishments do you offer?",
    answer:
      "We offer hand and machine embroidery, appliqué, fancy badges, fancy zipper pullers, custom labels, hangtags, and lock-stitch buttonhole attachments tailored to each brand's design.",
  },
  {
    category: "Sampling & Design",
    question: "What yarns and raw materials does Softex specialize in?",
    answer:
      "Softex is principally a cotton sweater manufacturer working with dyed cotton yarns in 20/2, 32/2, and 40/2 counts, fancy yarns imported from Taiwan and China, and nylon, viscose, angora, and alpaca blends. All materials are AZO- and formaldehyde-free, with OEKO-TEX® yarns available on request.",
  },
  {
    category: "Production & Quality",
    question: "How does Softex manage quality assurance?",
    answer:
      "We maintain an independent 20-person Quality Assurance team operating separately from factory production controls. Every section has an audit station controlled to a strict AQL 1.5 standard from yarn arrival through final truck loading.",
  },
  {
    category: "Production & Quality",
    question: "What product safety tests do you perform on garments?",
    answer:
      "Button attachments are tested using SAFQ pull-testing machines to 70 Newton (adult) and 90 Newton (children's). Every broken needle is logged daily under our strict Needle Policy, and every finished garment passes through a LOCK needle detector before packing.",
  },
  {
    category: "Production & Quality",
    question: "Which certifications and compliance audits does Softex hold?",
    answer:
      "Softex holds an ACCORD Letter of Recognition on Fire and Building Safety (#9329) and Bureau Veritas Scope Certificates for GRS v4.0, GOTS v7.0, OCS v3.0, and RCS v2.0. We also enforce a strict zero-tolerance child labor policy aligned with UN Convention Art. 32.1 and ILO Convention No. 138.",
  },
  {
    category: "Shipping & Payment",
    question: "Which export markets and brands does Softex supply?",
    answer:
      "Softex exports high-quality sweaters to leading European and international brands including Peek & Cloppenburg, PROMOD, DISTRICENTRE, TAROCASH, TEX-EBO, OMNIBRAND, and EUROPETEX.",
  },
  {
    category: "Shipping & Payment",
    question: "Which shipping terms (Incoterms) do you support?",
    answer:
      "We support FOB, CIF, EXW, and DDP shipping terms confirmed per order based on volume, lead time, and destination country.",
  },
  {
    category: "Shipping & Payment",
    question: "How can we contact Softex management directly?",
    answer:
      "You can reach Mr. Md Rezwan Selim (Managing Director) at rezwan@softexsweater.com or by telephone at +880 2-58814816 / 58814818 (Fax: +880 2-9895205), or submit an inquiry directly through our online RFQ form.",
  },
];
