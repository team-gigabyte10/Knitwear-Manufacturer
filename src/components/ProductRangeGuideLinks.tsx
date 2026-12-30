import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const productRanges = [
  {
    label: "Women's sweater manufacturing",
    meta: "5G–14G",
    href: "/womens-sweater-manufacturer",
  },
  {
    label: "Men's knitwear manufacturing",
    meta: "5G–14G",
    href: "/mens-knitwear-manufacturer",
  },
  {
    label: "Custom cardigan manufacturing",
    meta: "5G–14G",
    href: "/cardigan-manufacturer",
  },
  {
    label: "Custom beanie manufacturing",
    meta: "5G–12G",
    href: "/custom-beanie-manufacturer",
  },
  {
    label: "Knitted hat and scarf manufacturing",
    meta: "5G–12G",
    href: "/knitwear-accessories-manufacturer",
  },
];

export function ProductRangeGuideLinks() {
  return (
    <section className="rounded-sm border border-border-subtle bg-surface-elevated p-6 sm:p-8 space-y-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Product Applications
        </p>
        <h2 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          Apply this guide to your product range
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Choose the product line you are developing to review its construction,
          yarn options, and reference styles.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {productRanges.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="group flex items-center justify-between gap-3 rounded-sm border border-border bg-background px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background"
          >
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold leading-snug">
                {item.label}
              </p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-accent group-hover:text-background/70">
                {item.meta}
              </p>
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-background" />
          </Link>
        ))}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
          <Link
            href="/products"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Browse all reference styles
          </Link>
          <Link
            href="/materials"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Review yarn &amp; material options
          </Link>
          <Link
            href="/services"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Explore trims &amp; customization
          </Link>
        </div>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-foreground px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:bg-accent"
        >
          Request a Quotation for This Project
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
