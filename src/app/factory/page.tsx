import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HeartPulse, Award } from "lucide-react";
import {
  siteConfig,
  productionStages,
  qualityCheckpoints,
  certifications,
  workplaceHighlights,
} from "@/data/site";
import { OrderReviewLinks } from "@/components/OrderReviewLinks";

export const metadata: Metadata = {
  title: "Factory, Machinery & Compliance",
  description:
    "Inside Softex Sweater Industries in Dhaka EPZ, Bangladesh: 255,000 pcs/month capacity, 192 computerized jacquard/intarsia machines, AQL 1.5 QA, GRS/GOTS/OCS/RCS & ACCORD.",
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
            Dhaka EPZ Plant Built for Reliability
          </h1>
          <p className="text-base leading-relaxed text-muted">
            Located at {siteConfig.factoryAddress}, Softex combines German and
            Chinese computerized flat knitting machines, in-house laundry
            washing, finishing, and an independent 20-person AQL 1.5 QA team.
          </p>
        </div>
        <div className="lg:col-span-6">
          <img
            src="/images/factory/plant.jpg"
            alt="Softex Sweater Industries factory plant in Dhaka EPZ"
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

      {/* Gauge-wise Machine Distribution Table */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Production Capacity
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Gauge-Wise Knitting Machine Distribution
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Total facility capacity is approximately{" "}
            <strong className="text-foreground">255,000 pieces per month</strong>{" "}
            (including in-house laundry washing and finishing). Below is the
            computerized gauge-wise machine breakdown from our company profile:
          </p>
        </div>

        <div className="overflow-x-auto rounded-sm border border-border-subtle bg-surface-elevated">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-subtle bg-surface text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Gauge</th>
                <th className="px-5 py-3.5 font-semibold">Knitting Machines</th>
                <th className="px-5 py-3.5 font-semibold">Machine Type</th>
                <th className="px-5 py-3.5 text-right font-semibold">Pieces / Month</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {siteConfig.machineDistribution.map((row) => (
                <tr key={row.gauge}>
                  <td className="px-5 py-4 font-semibold text-foreground">{row.gauge}</td>
                  <td className="px-5 py-4 text-foreground">{row.machines}</td>
                  <td className="px-5 py-4 text-muted">{row.type}</td>
                  <td className="px-5 py-4 text-right font-medium text-foreground">
                    {row.monthlyCapacity}
                  </td>
                </tr>
              ))}
              <tr className="bg-surface/70 font-semibold text-foreground">
                <td className="px-5 py-3.5">Total</td>
                <td className="px-5 py-3.5">{siteConfig.machineTotals.machines} Machines</td>
                <td className="px-5 py-3.5 text-muted">Computerized Jacquard &amp; Intarsia</td>
                <td className="px-5 py-3.5 text-right">
                  {siteConfig.machineTotals.monthlyCapacity}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Real Factory Photo Gallery */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Inside Softex
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Production Sections &amp; Floor Gallery
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.factoryGallery.map((photo) => (
            <figure
              key={photo.src}
              className="overflow-hidden rounded-sm border border-border-subtle bg-surface-elevated"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="aspect-[16/11] w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-xs font-medium text-foreground">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Workflow */}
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

      {/* QA, Safety & Certificates */}
      <section
        id="certifications"
        className="rounded-sm border border-border-subtle bg-surface p-8 lg:p-10 space-y-10"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Quality Assurance &amp; Product Safety
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Independent AQL 1.5 QA &amp; Workplace Standards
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

        <div className="grid gap-5 border-t border-border-subtle pt-8 sm:grid-cols-2">
          {workplaceHighlights.map((wh) => (
            <div
              key={wh.title}
              className="rounded-sm border border-border-subtle bg-background p-5"
            >
              <div className="flex items-center gap-2">
                <HeartPulse className="h-4 w-4 text-accent" />
                <h3 className="font-display text-sm font-semibold text-foreground">
                  {wh.title}
                </h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{wh.detail}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-border-subtle pt-8">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Scope Certificates &amp; Safety Recognition
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {c.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrderReviewLinks compact />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-10">
        <p className="text-sm text-muted">
          Want to schedule a factory visit in Dhaka EPZ or request renewed certificate copies?
        </p>
        <Link
          href="/team"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Contact Our Team
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
