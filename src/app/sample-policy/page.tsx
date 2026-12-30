import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Layers } from "lucide-react";
import { siteConfig } from "@/data/site";
import { OrderReviewLinks } from "@/components/OrderReviewLinks";

export const metadata: Metadata = {
  title: "Sample Policy | Development & Approval Steps",
  description:
    "How Softex develops and approves sweater samples from buyer specs or in-house yarn programs — including proto samples, approval comments, and pre-production gates.",
};

const sampleSteps = [
  {
    step: "01",
    title: "Buyer Inquiry & Spec Confirmation",
    detail:
      "Share your tech pack, reference photos, sketch, or physical sample along with yarn composition, gauge, target weight, colors, and size chart.",
  },
  {
    step: "02",
    title: "Yarn Selection & Gauge Setup",
    detail:
      "Choose from buyer-specified counts (e.g., 20/2, 32/2, 40/2 cotton or fancy Taiwan/China yarns) or select from Softex's in-house sample technician yarn library.",
  },
  {
    step: "03",
    title: "Prototype Sample Development",
    detail:
      "Our sample technicians knit, link, trim, and wash a prototype sample matching your stitch structure, measurements, embroidery, appliqué, or zipper pullers.",
  },
  {
    step: "04",
    title: "Buyer Fit & Comment Review",
    detail:
      "Samples are dispatched for buyer review. Confirm hand feel, shrinkage stability, stitch tension, trim placement, and any measurement adjustments.",
  },
  {
    step: "05",
    title: "Pre-Production (PP) Approval Gate",
    detail:
      "Updated PP sample incorporates final comments, exact bulk dye-lot yarn, approved labels/buttons, and SAFQ pull-test compliance.",
  },
  {
    step: "06",
    title: "Bulk Production Release",
    detail:
      "Once the PP sample, inspection standard (AQL 1.5), and packing instructions are signed off, bulk knitting begins on our Dhaka EPZ floor.",
  },
];

export default function SamplePolicyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          03 · Sample Policy
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Sample Development &amp; Approval Steps
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Softex develops styles directly on buyer demand following exact
          specifications and yarn requirements—and maintains an in-house sample
          technician team developing seasonal yarn qualities and silhouettes.
        </p>
      </header>

      {/* Quick Terms Bar */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-sm border border-border-subtle bg-surface p-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <Clock className="h-3.5 w-3.5" />
            Proto Sample Lead Time
          </span>
          <p className="mt-2 font-display text-2xl font-semibold text-foreground">
            {siteConfig.leadTimes.sampleSweater}
          </p>
          <p className="mt-1 text-xs text-muted">
            Depends on yarn availability and embellishment complexity.
          </p>
        </div>
        <div className="rounded-sm border border-border-subtle bg-surface p-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <Layers className="h-3.5 w-3.5" />
            Supported Gauges
          </span>
          <p className="mt-2 font-display text-2xl font-semibold text-foreground">
            5G – 14G
          </p>
          <p className="mt-1 text-xs text-muted">
            Fine-gauge, intarsia, and jacquard computerized programs.
          </p>
        </div>
        <div className="rounded-sm border border-border-subtle bg-surface p-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <CheckCircle2 className="h-3.5 w-3.5 text-sage" />
            Bulk Gate Standard
          </span>
          <p className="mt-2 font-display text-2xl font-semibold text-foreground">
            PP Sign-Off + AQL 1.5
          </p>
          <p className="mt-1 text-xs text-muted">
            Clear specs locked before bulk knitting begins.
          </p>
        </div>
      </section>

      {/* 6 Step Flow */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {sampleSteps.map((s) => (
          <div
            key={s.step}
            className="rounded-sm border border-border-subtle bg-surface-elevated p-6"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Step {s.step}
            </span>
            <h2 className="mt-2 font-display text-lg font-semibold text-foreground">
              {s.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.detail}</p>
          </div>
        ))}
      </section>

      {/* Checklist */}
      <section className="rounded-sm border border-border-subtle bg-surface p-8 space-y-4">
        <h2 className="font-display text-xl font-semibold text-foreground">
          What to Confirm Before Requesting a Sample
        </h2>
        <div className="grid gap-3 text-sm text-foreground sm:grid-cols-2">
          {[
            "Style code, tech pack, sketch, or physical reference garment",
            "Target yarn composition & count (e.g., 20/2, 32/2, 40/2 cotton)",
            "Stitch structure & gauge (5G, 7G, 9G, 12G, or 14G)",
            "Measurement spec sheet & grading requirements",
            "Trims: embroidery, appliqué, badges, buttons, zipper pullers",
            "Color references (Pantone TCX/TPX) & courier destination",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <OrderReviewLinks currentPath="/sample-policy" compact />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-8">
        <p className="text-sm text-muted">
          Ready to kick off sample development with our technician team?
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Submit Sample Inquiry
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
