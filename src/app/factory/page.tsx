import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import {
  siteConfig,
  productionStages,
  qualityCheckpoints,
  certifications,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Factory & Production Capabilities",
  description:
    "Inside our 3,000 m² knitwear facility: 400+ computerized flat knitting machines (3G–18G), in-house linking, washing, AQL quality control, and export packing.",
};

export default function FactoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      <header className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Manufacturing Facility
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Built for Consistent Bulk Quality
          </h1>
          <p className="text-base leading-relaxed text-muted">
            Located in Gazipur—one of Bangladesh&apos;s premier export
            knitwear hubs—our {siteConfig.facilityArea} facility integrates
            knitting, linking, washing, pressing, inspection, and packing under
            direct production control with streamlined access to Chattogram Port
            and Dhaka Airport.
          </p>
        </div>
        <div className="lg:col-span-6">
          <img
            src="/images/factory-knitting.jpg"
            alt="Rows of computerized flat knitting machines in our bright knitwear facility"
            className="aspect-[16/10] w-full rounded-sm border border-border object-cover"
          />
        </div>
      </header>

      <section className="grid grid-cols-2 divide-x divide-y divide-border-subtle rounded-sm border border-border-subtle bg-surface-elevated sm:divide-y-0 lg:grid-cols-4">
        {siteConfig.stats.map((stat) => (
          <div key={stat.label} className="p-6">
            <p className="font-display text-3xl font-semibold text-foreground">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent">
              {stat.label}
            </p>
            <p className="mt-1 text-xs text-muted">{stat.detail}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Supported Gauges
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Computerized Flat Knitting (3G–18G)
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {siteConfig.gauges.map((g) => (
            <span
              key={g}
              className="rounded-sm border border-border bg-surface-elevated px-5 py-3 font-display text-base font-semibold text-foreground"
            >
              {g}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            In-House Workflow
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Six-Stage Production Process
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {productionStages.map((s) => (
            <div
              key={s.step}
              className="rounded-sm border border-border-subtle bg-surface-elevated p-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Stage {s.step}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-sm border border-border-subtle bg-surface p-8 lg:p-10 space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Quality Assurance
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Four-Gate Inspection &amp; Compliance
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {qualityCheckpoints.map((qc) => (
            <div
              key={qc.title}
              className="rounded-sm border border-border-subtle bg-surface-elevated p-5"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sage" />
                <h3 className="font-display text-base font-semibold text-foreground">
                  {qc.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{qc.detail}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-border-subtle pt-8">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Certification &amp; Traceability Programs (Editable Placeholders)
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c) => (
              <div
                key={c.code}
                className="rounded-sm border border-border bg-background p-4"
              >
                <p className="font-display text-sm font-semibold text-foreground">
                  {c.code}
                </p>
                <p className="text-xs font-medium text-accent">{c.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {c.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-10">
        <p className="text-sm text-muted">
          Want to schedule a factory visit or live video walkthrough?
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Contact Our Factory Team
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
