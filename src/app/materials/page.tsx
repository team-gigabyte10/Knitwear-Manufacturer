import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { materials } from "@/data/materials";

export const metadata: Metadata = {
  title: "Yarns & Materials Guide",
  description:
    "Explore cashmere, extra-fine merino wool, lambswool, alpaca, mohair, organic cotton, and GRS-recycled yarn options for custom OEM/ODM knitwear.",
};

export default function MaterialsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Yarn &amp; Fiber Library
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Materials &amp; Sourcing Options
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          We partner directly with established spinning mills to supply natural,
          luxury, and recycled yarns across fine to chunky gauges. Custom
          Pantone lab-dipping and stock-color programs are both supported.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {materials.map((mat) => (
          <article
            key={mat.id}
            className="flex flex-col rounded-sm border border-border-subtle bg-surface-elevated p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  {mat.season} · {mat.origin}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-foreground">
                  {mat.name}
                </h2>
              </div>
              <span
                className="h-12 w-12 shrink-0 rounded-sm border border-border shadow-[inset_0_1px_2px_rgba(30,30,28,0.12)]"
                style={{
                  backgroundColor: mat.swatchColor,
                  backgroundImage:
                    "repeating-linear-gradient(135deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 2px, transparent 2px, transparent 5px), repeating-linear-gradient(45deg, rgba(30,30,28,0.08) 0px, rgba(30,30,28,0.08) 2px, transparent 2px, transparent 5px)",
                }}
                aria-hidden="true"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-foreground">
              <span className="rounded-sm bg-surface px-2.5 py-1">
                Spec: {mat.micronOrSpec}
              </span>
              <span className="rounded-sm bg-surface px-2.5 py-1">
                Gauges: {mat.bestGauges}
              </span>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-foreground">
              {mat.characteristics.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            <p className="mt-auto border-t border-border-subtle pt-4 mt-5 text-xs text-muted">
              <strong className="text-foreground">Ideal for:</strong> {mat.idealFor}
            </p>
          </article>
        ))}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-6 rounded-sm border border-border bg-surface p-8">
        <div className="max-w-xl">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Need physical yarn shade cards or hand-feel swatches?
          </h2>
          <p className="mt-1 text-sm text-muted">
            Request seasonal color cards for cashmere, merino, lambswool, or
            cotton blends in your RFQ note.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Request Swatch Cards
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
