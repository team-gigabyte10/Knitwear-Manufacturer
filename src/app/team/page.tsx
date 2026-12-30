import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Printer, Clock } from "lucide-react";
import { siteConfig } from "@/data/site";
import { TeamDirectory } from "@/components/TeamDirectory";

export const metadata: Metadata = {
  title: "Contact Our Team",
  description:
    "Connect directly with Softex Sweater Industries departments — leadership, merchandising, sample development, AQL 1.5 QA & compliance, production planning, and export.",
};

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      <header className="flex flex-col items-start justify-between gap-6 border-b border-border-subtle pb-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Direct Department Directory
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Contact Our Team
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Backed by 850+ staff and over 80 experienced supervisors and
            managers, reach the right Softex department directly for faster
            costing, sampling, compliance audits, or factory visit scheduling.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-foreground px-5 py-3 text-xs font-semibold uppercase tracking-wider text-background hover:bg-accent"
        >
          Go to RFQ Quote Form
          <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      <TeamDirectory />

      {/* Office & Factory Location Cards */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-sm border border-border-subtle bg-surface p-7 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Corporate &amp; Merchandising
          </p>
          <h2 className="font-display text-xl font-semibold text-foreground">
            Head Office — Gulshan 2, Dhaka
          </h2>
          <p className="flex items-start gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{siteConfig.address}</span>
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-accent" />
              {siteConfig.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Printer className="h-3.5 w-3.5 text-accent" />
              Fax: {siteConfig.fax}
            </span>
          </div>
        </div>

        <div className="rounded-sm border border-border-subtle bg-surface p-7 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">
            Manufacturing &amp; QA Audits
          </p>
          <h2 className="font-display text-xl font-semibold text-foreground">
            Factory Plant — Dhaka EPZ, Savar
          </h2>
          <p className="flex items-start gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
            <span>{siteConfig.factoryAddress}</span>
          </p>
          <p className="flex items-center gap-1.5 pt-2 text-xs text-foreground">
            <Clock className="h-3.5 w-3.5 text-accent" />
            {siteConfig.businessHours}
          </p>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-6 rounded-sm border border-border bg-surface-elevated p-8">
        <div className="max-w-xl">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Have a multi-style tech pack ready for costing?
          </h2>
          <p className="mt-1 text-sm text-muted">
            Use our structured RFQ form to attach tech packs, style quantities,
            target delivery dates, and yarn preferences.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Submit RFQ Form
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
