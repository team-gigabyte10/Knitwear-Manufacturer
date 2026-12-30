import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Factory, Tag, Truck } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "OEM / ODM & Private Label Services",
  description:
    "Factory-direct OEM production from tech packs, ODM seasonal development, custom private-label trims, packaging, and global FOB/CIF/EXW/DDP shipping.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Capabilities &amp; Services
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          OEM, ODM &amp; Private Label Knitwear
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          We support emerging DTC labels, established fashion brands, importers,
          and retail wholesalers from first yarn swatch to export-ready cartons.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-sm border border-border bg-surface-elevated p-8 space-y-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-surface text-accent">
            <Layers className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            OEM Manufacturing (Your Design)
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Send us a complete tech pack, measurement chart, sketch, or physical
            reference garment. Our pattern engineers translate every detail into
            computerized flat-knitting programs for exact execution.
          </p>
          <ul className="space-y-2.5 text-sm text-foreground">
            {[
              "Accurate gauge matching from 3G chunky to 18G ultra-fine",
              "Custom Pantone yarn lab-dipping and dye-lot archiving",
              "Proto sample (3–5 days), salesman sample, and PP approval gates",
              "Strict confidentiality for client designs and proprietary blocks",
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
            ODM Development (Our Silhouettes)
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Accelerate seasonal launches by adapting our tested sweaters,
            cardigans, knit dresses, hats, and scarves to your target wholesale
            cost, customer fit, and yarn preferences.
          </p>
          <ul className="space-y-2.5 text-sm text-foreground">
            {[
              "Seasonal reference library across menswear, womenswear & accessories",
              "Yarn substitution guidance to hit target FOB price points",
              "Faster development with in-stock core wool, merino & cashmere shades",
              "Flexible colorways and coordinated accessory gift sets",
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
            Private Label Branding &amp; Packaging
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Every bulk order leaves our finishing room retail-ready with custom
            trims, labeling, and export presentation matched to your market.
          </p>
          <div className="grid gap-3 pt-2 text-sm text-foreground sm:grid-cols-2">
            {[
              "Woven & printed main labels",
              "Size tabs & care/composition labels",
              "Embroidery, intarsia & jacquard",
              "Horn, corozo & logo-engraved buttons",
              "Custom hangtags & barcode stickers",
              "Recycled polybags & gift boxes",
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
            Commercial Terms &amp; Export
          </h2>
          <div className="divide-y divide-border-subtle rounded-sm border border-border-subtle bg-surface-elevated text-sm">
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Standard MOQ</span>
              <span className="font-medium text-foreground">300 pcs / style (200 for cashmere)</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Sweater Sample Time</span>
              <span className="font-medium text-foreground">{siteConfig.leadTimes.sampleSweater}</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Accessory Sample Time</span>
              <span className="font-medium text-foreground">{siteConfig.leadTimes.sampleAccessory}</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Bulk Lead Time</span>
              <span className="font-medium text-foreground">{siteConfig.leadTimes.bulkProduction}</span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-muted">Supported Incoterms</span>
              <span className="font-medium text-foreground">{siteConfig.incoterms.join(" · ")}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border-subtle pt-10">
        <div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Ready to price your style list?
          </h2>
          <p className="mt-1 text-sm text-muted">
            Share target quantities, fiber preference, and destination port for a detailed quotation.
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
