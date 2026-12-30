import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2, Award, HeartPulse } from "lucide-react";
import {
  siteConfig,
  qualityCheckpoints,
  workplaceHighlights,
  certifications,
} from "@/data/site";
import { OrderReviewLinks } from "@/components/OrderReviewLinks";
import { ProductRangeGuideLinks } from "@/components/ProductRangeGuideLinks";
import { RelatedGuidesBar } from "@/components/RelatedGuidesBar";

export const metadata: Metadata = {
  title: "Quality Control Process | AQL 1.5 & Product Safety",
  description:
    "Explore Softex's independent 20-person QA team, AQL 1.5 audit stations, SAFQ 70N/90N button strength testing, LOCK needle detection, and compliance standards.",
};

export default function QualityControlPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
      <header className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            02 · Quality Control
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Garment Quality Checks &amp; Product Safety
          </h1>
          <p className="text-base leading-relaxed text-muted">
            {siteConfig.legalName} maintains an independent Quality Assurance
            Department of 20 dedicated personnel—operating separately from
            factory production controls to audit every section on a strict{" "}
            <strong className="text-foreground">AQL 1.5</strong> standard from
            yarn arrival to truck loading.
          </p>
        </div>
        <div className="lg:col-span-5">
          <img
            src="/images/factory/metal-detection.png"
            alt="Softex LOCK needle and metal detection safety station"
            className="aspect-[16/11] w-full rounded-sm border border-border object-cover"
          />
        </div>
      </header>

      {/* Four QA Gates */}
      <section className="grid gap-5 sm:grid-cols-2">
        {qualityCheckpoints.map((qc) => (
          <div
            key={qc.title}
            className="rounded-sm border border-border-subtle bg-surface-elevated p-6"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-sage" />
              <h2 className="font-display text-lg font-semibold text-foreground">
                {qc.title}
              </h2>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">{qc.detail}</p>
          </div>
        ))}
      </section>

      {/* Product Safety & Raw Material Compliance */}
      <section className="grid gap-6 rounded-sm border border-border-subtle bg-surface p-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Physical Product Safety Standards
          </h2>
          <ul className="space-y-2.5 text-sm text-foreground">
            {[
              "SAFQ button pull-testing: 70 Newton (adult garments)",
              "SAFQ button pull-testing: 90 Newton (children's garments)",
              "Lock-stitch machines for all buttonholes & attachments",
              "Daily broken-needle accounting log under strict Needle Policy",
              "100% LOCK needle detector scan prior to carton packing",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Chemical &amp; Social Compliance
          </h2>
          <ul className="space-y-2.5 text-sm text-foreground">
            {[
              "All raw materials are AZO-free and formaldehyde-free",
              "OEKO-TEX® Standard yarns available upon buyer request",
              "Zero-tolerance child labor policy (UN Convention Art. 32.1 / ILO No. 138)",
              "Regular fire safety drills & outward-opening emergency exits",
              "3 on-duty medical doctors & First Aid dispensary on site",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Workplace Safety */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {workplaceHighlights.map((wh) => (
          <div
            key={wh.title}
            className="rounded-sm border border-border-subtle bg-surface-elevated p-5"
          >
            <div className="flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-accent" />
              <h3 className="font-display text-sm font-semibold text-foreground">
                {wh.title}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">{wh.detail}</p>
          </div>
        ))}
      </section>

      {/* Certificates */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Scope Certificates &amp; Safety Recognition
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <div
              key={c.code}
              className="rounded-sm border border-border bg-surface-elevated p-5"
            >
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-sage" />
                <p className="font-display text-sm font-semibold text-foreground">
                  {c.code}
                </p>
              </div>
              <p className="mt-1 text-xs font-medium text-accent">{c.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{c.note}</p>
            </div>
          ))}
        </div>
      </section>

      <ProductRangeGuideLinks />

      <OrderReviewLinks currentPath="/quality-control" compact />
      <RelatedGuidesBar currentPath="/quality-control" />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-8">
        <p className="text-sm text-muted">
          Need audit reports or renewed Bureau Veritas certificate copies?
        </p>
        <Link
          href="/team"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Contact QA &amp; Compliance
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
