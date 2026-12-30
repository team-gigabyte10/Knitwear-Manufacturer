import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Award, Users, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.legalName} — our Bangladesh knitwear heritage, manufacturing philosophy, and long-term OEM/ODM partnerships.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
      <header className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            About {siteConfig.name}
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Dedicated Flat-Knit Specialists Since 2012
          </h1>
          <p className="text-base leading-relaxed text-muted">
            {siteConfig.legalName} is a factory-direct OEM and ODM knitwear
            manufacturer serving apparel brands, importers, and wholesalers
            worldwide. We combine traditional linking craftsmanship with
            computerized flat-knitting precision to deliver dependable bulk
            collections season after season.
          </p>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
            <MapPin className="h-4 w-4 text-accent" />
            {siteConfig.address}
          </p>
        </div>

        <div className="lg:col-span-6">
          <img
            src="/images/hero-knitwear.jpg"
            alt="Neatly folded finished knitwear sweaters ready for inspection"
            className="aspect-[16/11] w-full rounded-sm border border-border object-cover"
          />
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Award,
            title: "Direct Mill Pricing",
            text: "Work directly with the production floor—no trading-company markups and faster technical feedback during sampling.",
          },
          {
            icon: Users,
            title: "Responsive Merchandising",
            text: "Dedicated English-speaking account coordinators guide yarn sourcing, lab-dips, fit revisions, and export documentation.",
          },
          {
            icon: ShieldCheck,
            title: "Consistent Bulk Standards",
            text: "Every shipment passes multi-stage measurement audits, wash-stability checks, needle detection, and AQL inspection.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-sm border border-border-subtle bg-surface-elevated p-7"
          >
            <item.icon className="h-6 w-6 text-accent" />
            <h2 className="mt-4 font-display text-lg font-semibold text-foreground">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-sm border border-border-subtle bg-surface p-8 lg:flex lg:items-center lg:justify-between lg:p-10">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Planning your next knitwear program?
          </h2>
          <p className="mt-2 text-sm text-muted">
            Send your reference images or tech packs and we will prepare a clear
            costing sheet and sampling timeline.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3 lg:mt-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/factory"
            className="inline-flex items-center gap-2 rounded-sm border border-border bg-background px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground hover:border-foreground"
          >
            See Factory Specs
          </Link>
        </div>
      </section>
    </div>
  );
}
