import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Factory, Tag, Truck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { OrderReviewLinks } from "@/components/OrderReviewLinks";

export const metadata: Metadata = {
  title: "OEM / ODM & Sweater Manufacturing Services",
  description:
    "Fine-gauge, intarsia, and jacquard sweater manufacturing with in-house design development, embroidery, appliqué, fancy badges, and AQL 1.5 quality control.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Capabilities &amp; Services
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Fine-Gauge, Intarsia &amp; Jacquard Expertise
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Softex combines German and Chinese computerized flat-knitting
          machinery with an experienced sample technician team and independent
          AQL 1.5 quality assurance.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-sm border border-border bg-surface-elevated p-8 space-y-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-surface text-accent">
            <Layers className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            OEM Manufacturing (Buyer Specs)
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Softex develops styles on buyer demand following exact specs,
            tech packs, and yarn requirements—sending prototypes for approval
            comments before bulk production.
          </p>
          <ul className="space-y-2.5 text-sm text-foreground">
            {[
              "Fine-gauge 9/12/14G Jacquard & Intarsia (120 machines)",
              "Chunky/mid-gauge 5/7G Jacquard (72 machines)",
              "Dyed cotton yarns (20/2, 32/2, 40/2) & imported fancy yarns",
              "AZO- and formaldehyde-free materials; OEKO-TEX® on request",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-sm border border-border bg-surface-elevated p-8 space-y-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-surface text-accent">
            <Factory className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            ODM Development (In-House Program)
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Our dedicated sample technician team develops original styles and
            seasonal yarn qualities. Buyers frequently select yarn options from
            this program to fit their target price and performance needs.
          </p>
          <ul className="space-y-2.5 text-sm text-foreground">
            {[
              "Original seasonal silhouettes & yarn development library",
              "Hands-on technical support from 80+ experienced supervisors",
              "Optimum price-performance ratio for global retail buyers",
              "Consistent on-time delivery for European & international markets",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="grid gap-8 rounded-sm border border-border-subtle bg-surface p-8 lg:grid-cols-2 lg:p-10">
        <div className="space-y-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-background text-accent">
            <Tag className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Trims, Accessories &amp; Value-Add
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Softex integrates a wide range of trims and value-added finishing
            directly into the production process.
          </p>
          <div className="grid gap-3 pt-2 text-sm text-foreground sm:grid-cols-2">
            {[
              "Hand & machine embroidery",
              "Custom appliqué work",
              "Fancy badges & patches",
              "Fancy zipper pullers",
              "Lock-stitch buttonholes",
              "Private-label trims & packing",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-background text-accent">
            <Truck className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Capacity &amp; Commercial Standards
          </h2>
          <div className="divide-y divide-border-subtle rounded-sm border border-border-subtle bg-surface-elevated text-sm">
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Total Monthly Capacity</span>
              <span className="font-medium text-foreground">255,000 pcs / month</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Computerized Machines</span>
              <span className="font-medium text-foreground">192 (5G–14G Jacquard &amp; Intarsia)</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Quality Standard</span>
              <span className="font-medium text-foreground">AQL 1.5 (Independent 20-person QA)</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Button Pull Test</span>
              <span className="font-medium text-foreground">SAFQ 70N (Adult) / 90N (Children)</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Supported Incoterms</span>
              <span className="font-medium text-foreground">{siteConfig.incoterms.join(" · ")}</span>
            </div>
          </div>
        </div>
      </section>

      <OrderReviewLinks compact />

      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border-subtle pt-10">
        <div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Ready to develop your next sweater program?
          </h2>
          <p className="mt-1 text-sm text-muted">
            Send your style code, quantities, yarn composition, and target delivery date.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Start an RFQ
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
