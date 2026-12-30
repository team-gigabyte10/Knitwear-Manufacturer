import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig, productionStages } from "@/data/site";
import { OrderReviewLinks } from "@/components/OrderReviewLinks";

export const metadata: Metadata = {
  title: "Production Process | Knitting-to-Shipment Workflow",
  description:
    "Follow Softex Sweater Industries' 6-stage sweater production workflow in Dhaka EPZ — from yarn sourcing and 5G–14G computerized knitting to linking, washing, and export.",
};

export default function ProductionProcessPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          01 · Production Workflow
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Knitting-to-Shipment Production Process
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Every order at {siteConfig.legalName} moves through six controlled
          in-house stages at our Dhaka EPZ plant—combining German and Chinese
          computerized flat-knitting machinery, skilled linking, laundry
          washing, and AQL 1.5 inspection.
        </p>
      </header>

      {/* 6 Stages */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {productionStages.map((stage) => (
          <div
            key={stage.step}
            className="rounded-sm border border-border-subtle bg-surface-elevated p-6"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Stage {stage.step}
            </span>
            <h2 className="mt-2 font-display text-lg font-semibold text-foreground">
              {stage.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {stage.description}
            </p>
          </div>
        ))}
      </section>

      {/* Machine Table */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Gauge-Wise Machine Allocation
        </h2>
        <p className="max-w-2xl text-sm text-muted">
          Total facility capacity is approximately{" "}
          <strong className="text-foreground">255,000 pieces per month</strong>{" "}
          with in-house washing and finishing. Computerized gauge distribution:
        </p>
        <div className="overflow-x-auto rounded-sm border border-border-subtle bg-surface-elevated">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-subtle bg-surface text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Gauge</th>
                <th className="px-5 py-3.5 font-semibold">Knitting Machines</th>
                <th className="px-5 py-3.5 font-semibold">Type</th>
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

      {/* Floor Photos */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Production Sections at Dhaka EPZ
        </h2>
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

      <OrderReviewLinks currentPath="/production-process" compact />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-8">
        <p className="text-sm text-muted">
          Want to book production capacity for your upcoming season?
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Request a Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
