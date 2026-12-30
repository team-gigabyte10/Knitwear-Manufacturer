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
  Award,
} from "lucide-react";
import {
  siteConfig,
  productionStages,
  qualityCheckpoints,
  certifications,
} from "@/data/site";
import { categories, products } from "@/data/products";
import { materials } from "@/data/materials";
import { faqs } from "@/data/faq";
import { ProductCard } from "@/components/ProductCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { OrderReviewLinks } from "@/components/OrderReviewLinks";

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
              Est. 1994 · Dhaka EPZ, Bangladesh
            </div>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]">
              Fine-Gauge, Intarsia &amp; Jacquard Sweater Manufacturing
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.legalName} produces high-quality knitted sweaters for
              leading global apparel brands—backed by 850+ staff, German &amp;
              Chinese computerized machinery, and independent AQL 1.5 quality
              assurance.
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
                href="/factory"
                className="inline-flex items-center gap-2 rounded-sm border border-foreground/25 bg-background px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground"
              >
                View Factory &amp; Certs
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent" />
                255,000 pcs/month capacity
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-accent" />
                Gauges 5G–14G Jacquard &amp; Intarsia
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-accent" />
                Trusted European Exporter
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-border bg-background shadow-sm">
              <img
                src="/images/hero-knitwear.jpg"
                alt="Softex fine-gauge, intarsia, and jacquard knitted sweaters"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-sm border border-white/20 bg-foreground/85 px-4 py-3 text-background backdrop-blur-sm">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-background/65">
                    Certified Sustainable Production
                  </p>
                  <p className="text-sm font-medium">
                    GRS v4.0 · GOTS v7.0 · OCS v3.0 · RCS v2.0 · ACCORD
                  </p>
                </div>
                <Link
                  href="/factory#certifications"
                  className="shrink-0 text-xs font-medium underline underline-offset-4 hover:text-accent"
                >
                  Verify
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

      {/* Trusted Global Clients Strip */}
      <section className="border-b border-border-subtle bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
            Trusted by Global Apparel Brands &amp; European Buyers
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {siteConfig.clients.map((client) => (
              <span
                key={client}
                className="font-display text-sm font-semibold tracking-[0.14em] text-foreground/75 sm:text-base"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Product Programs
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Knitwear Built to Buyer Specs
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
              Development &amp; Finishing
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Design, Manufacturing &amp; Trims
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              With over 80 experienced supervisors and an in-house sample
              technician team, Softex delivers hands-on production control from
              initial yarn swatch to final export carton.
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
                Exact sweater execution developed from buyer inquiries, specs,
                tech packs, and yarn requirements.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                {[
                  "9/12/14G Jacquard & Intarsia (120 machines)",
                  "5/7G Jacquard (72 machines)",
                  "AZO- & formaldehyde-free yarns",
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
                In-House Style &amp; Yarn Dev
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Our sample technician team continuously develops original
                styles and yarn qualities buyers can adopt directly.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                {[
                  "Dyed cotton counts: 20/2, 32/2, 40/2",
                  "Fancy yarns imported from Taiwan & China",
                  "Nylon, viscose, angora & alpaca blends",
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
                Value-Added Trims
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Integrated trims and accessories that elevate finished retail
                presentation right on our production line.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                {[
                  "Hand & machine embroidery",
                  "Custom appliqué & fancy badges",
                  "Fancy zipper pullers & lock-stitch trims",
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
            From Buyer Inquiry to Export Shipment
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
              src="/images/factory/knitting.png"
              alt="Softex computerized flat knitting section in Dhaka EPZ"
              className="aspect-[16/10] w-full rounded-sm object-cover border border-background/15"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Facility &amp; Quality Assurance
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Dhaka EPZ Facility · AQL 1.5 Independent QA
            </h2>
            <p className="text-sm leading-relaxed text-background/75 sm:text-base">
              With 850 staff and workers, German and Chinese computerized flat
              knitting machines, in-house washing, and an independent 20-person
              Quality Assurance team, Softex ensures consistent quality from
              yarn arrival to truck loading.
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
              Tour Our Factory &amp; Certificates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Certifications Bar */}
      <section className="border-b border-border-subtle bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Verified Compliance
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                Certifications &amp; Safety Standards
              </h2>
            </div>
            <Link
              href="/factory#certifications"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              View scope certificates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {certifications.map((c) => (
              <div
                key={c.code}
                className="rounded-sm border border-border-subtle bg-background p-4"
              >
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 shrink-0 text-sage" />
                  <p className="font-display text-sm font-semibold text-foreground">
                    {c.code}
                  </p>
                </div>
                <p className="mt-1 text-xs font-medium text-accent">{c.title}</p>
              </div>
            ))}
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
                Yarns &amp; Raw Materials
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

      {/* Pre-Order Review Guides */}
      <OrderReviewLinks />

      {/* Final RFQ Banner */}
      <section className="border-t border-border-subtle bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Partner With Softex
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground">
              Send Your Inquiry or Tech Pack
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Connect directly with our Dhaka management and merchandising team
              for costing, yarn swatches, and production scheduling.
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
              Email {siteConfig.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
