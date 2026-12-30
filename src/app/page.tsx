import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Tag,
  ShieldCheck,
  Clock,
  Globe,
  Factory,
} from "lucide-react";
import { siteConfig, productionStages, qualityCheckpoints } from "@/data/site";
import { categories, products } from "@/data/products";
import { materials } from "@/data/materials";
import { faqs } from "@/data/faq";
import { ProductCard } from "@/components/ProductCard";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const topFaqs = faqs.slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-sm border border-border bg-background/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              <Factory className="h-3.5 w-3.5" />
              Factory-Direct · Gazipur Knitwear Hub, Bangladesh
            </div>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              Custom OEM &amp; ODM Knitwear Built for Your Brand
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Direct production for apparel brands, importers, and wholesalers.
              Develop sweaters, cardigans, knit dresses, hats, and scarves from
              your sample or tech pack with fast 3–5 day prototyping.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:bg-accent"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-sm border border-foreground/25 bg-background px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground"
              >
                Browse Reference Styles
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent" />
                Samples in {siteConfig.leadTimes.sampleSweater}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-accent" />
                Gauges {siteConfig.gauges[0]}–{siteConfig.gauges[siteConfig.gauges.length - 1]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-accent" />
                {siteConfig.incoterms.join(" / ")} Shipping
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-border bg-background shadow-sm">
              <img
                src="/images/hero-knitwear.jpg"
                alt="Folded luxury wool and cashmere knitwear sweaters on warm stone surface"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-sm border border-white/20 bg-foreground/85 px-4 py-3 text-background backdrop-blur-sm">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-background/65">
                    Build-To-Order Program
                  </p>
                  <p className="text-sm font-medium">
                    Standard MOQ 300 pcs/style · Cashmere from 200 pcs
                  </p>
                </div>
                <Link
                  href="/services"
                  className="shrink-0 text-xs font-medium underline underline-offset-4 hover:text-accent"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-border-subtle bg-surface-elevated">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-border-subtle sm:divide-y-0 lg:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="px-6 py-8 text-center sm:text-left">
              <p className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-muted">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product Categories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Manufacturing Categories
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Reference Lines Built to Order
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 hover:text-accent"
          >
            View all styles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group flex flex-col overflow-hidden rounded-sm border border-border-subtle bg-surface-elevated transition-colors hover:border-foreground"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-sm bg-background/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground">
                  {cat.gauges}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-base font-semibold text-foreground group-hover:text-accent">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* OEM vs ODM Split */}
      <section className="border-y border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Development Models
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              OEM, ODM &amp; Private Label Services
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Whether you bring complete graded tech packs or want to adapt our
              proven reference silhouettes for your seasonal calendar, we manage
              every step in-house.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="flex flex-col rounded-sm border border-border bg-surface-elevated p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-surface text-accent">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                OEM Production
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Exact execution from your tech pack, physical garment sample,
                size chart, and specified yarn composition.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                {[
                  "Tech pack & measurement matching",
                  "Custom Pantone yarn lab-dipping",
                  "Fit, PP & shipment sample gates",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-sm border border-border bg-surface-elevated p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-surface text-accent">
                <Factory className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                ODM Development
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Start faster by customizing our seasonal knitwear silhouettes to
                hit your target market, gauge, and wholesale price point.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                {[
                  "Adaptable sweaters, cardigans & sets",
                  "Yarn & gauge optimization for cost",
                  "Rapid 3–5 day prototype sampling",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-sm border border-border bg-surface-elevated p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-surface text-accent">
                <Tag className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                Private Label Finishing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Retail-ready trims, branding, and export packaging prepared
                directly on our finishing floor.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                {[
                  "Woven main, size & care labels",
                  "Custom buttons, embroidery & jacquard",
                  "Hangtags, polybags & carton marks",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              Explore full OEM/ODM specifications
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Production Process Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Production Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            From Tech Pack to Export Carton
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {productionStages.map((stage) => (
            <div
              key={stage.step}
              className="rounded-sm border border-border-subtle bg-surface-elevated p-6"
            >
              <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Step {stage.step}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Factory & Quality Highlight */}
      <section className="border-y border-border-subtle bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <img
              src="/images/factory-knitting.jpg"
              alt="Computerized flat knitting machines running on clean factory floor"
              className="aspect-[16/10] w-full rounded-sm object-cover border border-background/15"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Facility &amp; Quality Assurance
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {siteConfig.facilityArea} In-House Knitwear Facility
            </h2>
            <p className="text-sm leading-relaxed text-background/75 sm:text-base">
              Equipped with over 400 computerized flat knitting machines across
              gauges 3G to 18G, with dedicated linking, washing, steam pressing,
              and AQL inspection teams under one roof.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {qualityCheckpoints.map((qc) => (
                <div
                  key={qc.title}
                  className="rounded-sm border border-background/15 bg-background/5 p-4"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-accent" />
                    <h3 className="text-sm font-semibold">{qc.title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-background/70">
                    {qc.detail}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/factory"
              className="inline-flex items-center gap-2 rounded-sm bg-background px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-accent hover:text-white"
            >
              Tour Our Factory Capabilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Reference Styles */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Sample Library
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Featured Reference Styles
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 hover:text-accent"
          >
            Filter full catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* Materials Preview */}
      <section className="border-y border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Yarns &amp; Fibers
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Curated Yarn Sourcing Library
              </h2>
            </div>
            <Link
              href="/materials"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              Explore yarn guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {materials.map((mat) => (
              <div
                key={mat.id}
                className="flex h-full items-start gap-4 rounded-sm border border-border-subtle bg-surface-elevated p-5"
              >
                <span
                  className="mt-0.5 h-11 w-11 shrink-0 rounded-sm border border-border shadow-[inset_0_1px_2px_rgba(30,30,28,0.12)]"
                  style={{
                    backgroundColor: mat.swatchColor,
                    backgroundImage:
                      "repeating-linear-gradient(135deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 2px, transparent 2px, transparent 5px), repeating-linear-gradient(45deg, rgba(30,30,28,0.08) 0px, rgba(30,30,28,0.08) 2px, transparent 2px, transparent 5px)",
                  }}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    {mat.name}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium uppercase tracking-wider text-accent">
                    <span className="whitespace-nowrap">{mat.bestGauges}</span>
                    <span className="text-border" aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">{mat.season}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {mat.idealFor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer FAQ Preview */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Buyer Guide
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10">
          <FaqAccordion items={topFaqs} />
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 hover:text-accent"
          >
            Read full buyer guide &amp; FAQs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Final RFQ Banner */}
      <section className="border-t border-border-subtle bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Start Your Next Collection
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground">
              Send Your Tech Pack or Reference Photo
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Receive a factory-direct quotation, yarn recommendations, and
              sampling schedule within 1 business day.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:bg-accent"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground"
            >
              Email Merchandising
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
