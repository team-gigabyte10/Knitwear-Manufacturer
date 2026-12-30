export type TeamDepartment =
  | "Leadership"
  | "Merchandising"
  | "Design & Sampling"
  | "QA & Compliance"
  | "Production"
  | "Export & Commercial";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: TeamDepartment;
  office: "Head Office" | "Factory Plant";
  email: string;
  phone: string;
  languages: string;
  summary: string;
  focusAreas: string[];
  initials: string;
  isPlaceholder?: boolean;
}

export const teamDepartments: TeamDepartment[] = [
  "Leadership",
  "Merchandising",
  "Design & Sampling",
  "QA & Compliance",
  "Production",
  "Export & Commercial",
];

/**
 * Editable directory for Softex Sweater Industries (Pvt.) Ltd.
 * Update placeholder emails/names below with real department contacts as needed.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "rezwan-selim",
    name: "Mr. Md Rezwan Selim",
    role: "Managing Director",
    department: "Leadership",
    office: "Head Office",
    email: "rezwan@softexsweater.com",
    phone: "+880 2-58814816",
    languages: "English, Bengali",
    summary:
      "Strategic leadership, global brand partnerships, executive escalations, and long-term capacity planning.",
    focusAreas: ["Brand Partnerships", "Key Accounts", "Strategic Orders"],
    initials: "RS",
  },
  {
    id: "merchandising-desk",
    name: "Merchandising Team",
    role: "Head of Merchandising & Marketing",
    department: "Merchandising",
    office: "Head Office",
    email: "merchandising@softexsweater.com",
    phone: "+880 2-58814818",
    languages: "English, Bengali",
    summary:
      "First point of contact for buyer inquiries, FOB costing, yarn pricing, seasonal booking, and order follow-up.",
    focusAreas: ["FOB Costing", "Buyer Inquiries", "Order Follow-Up"],
    initials: "MT",
    isPlaceholder: true,
  },
  {
    id: "design-sampling",
    name: "Sample & Design Team",
    role: "Lead Sample Technician",
    department: "Design & Sampling",
    office: "Factory Plant",
    email: "sampling@softexsweater.com",
    phone: "+880 2-58814816",
    languages: "English, Bengali",
    summary:
      "Develops styles from buyer tech packs and curates Softex's in-house seasonal yarn, gauge, and trim library.",
    focusAreas: ["Tech Packs", "Jacquard & Intarsia", "Yarn Programs"],
    initials: "DS",
    isPlaceholder: true,
  },
  {
    id: "qa-compliance",
    name: "QA & Compliance Team",
    role: "Head of Quality Assurance",
    department: "QA & Compliance",
    office: "Factory Plant",
    email: "compliance@softexsweater.com",
    phone: "+880 2-58814816",
    languages: "English, Bengali",
    summary:
      "Independent 20-person QA department overseeing AQL 1.5 audits, SAFQ button tests, needle detection, and GRS/GOTS/OCS/RCS compliance.",
    focusAreas: ["AQL 1.5 Audits", "GRS / GOTS / OCS / RCS", "ACCORD Safety"],
    initials: "QA",
    isPlaceholder: true,
  },
  {
    id: "production-planning",
    name: "Production Planning",
    role: "Factory Operations Manager",
    department: "Production",
    office: "Factory Plant",
    email: "production@softexsweater.com",
    phone: "+880 2-58814818",
    languages: "English, Bengali",
    summary:
      "Coordinates 850+ staff, 80+ supervisors, 192 computerized knitting machines (5G–14G), linking, washing, and finishing schedules.",
    focusAreas: ["Line Scheduling", "Dhaka EPZ Plant", "On-Time Delivery"],
    initials: "PP",
    isPlaceholder: true,
  },
  {
    id: "export-commercial",
    name: "Export & Commercial",
    role: "Commercial & Logistics Lead",
    department: "Export & Commercial",
    office: "Head Office",
    email: "export@softexsweater.com",
    phone: "+880 2-58814818",
    languages: "English, Bengali",
    summary:
      "Handles L/C & payment documentation, FOB/CIF/EXW/DDP shipments, packing lists, and customs coordination.",
    focusAreas: ["L/C & Terms", "Export Docs", "Freight Dispatch"],
    initials: "EC",
    isPlaceholder: true,
  },
];
