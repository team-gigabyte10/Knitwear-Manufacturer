import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Award, Users, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Softex",
  description: `Learn about ${siteConfig.legalName} — established in 1994 in Bangladesh, producing fine-gauge, intarsia, and jacquard sweaters for global apparel brands.`,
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
            Leading Sweater Manufacturing Since 1994
          </h1>
          <p className="text-base leading-relaxed text-muted">
            Established in 1994, {siteConfig.legalName} has built a lasting
            reputation for reliability, on-time delivery, and exacting quality.
            In 2012, Softex transitioned from manual knitting to computerized
            electronic machines—serving global brands including Peek &amp;
            Cloppenburg, PROMOD, DISTRICENTRE, TAROCASH, TEX-EBO, OMNIBRAND, and
            EUROPETEX.
          </p>
          <div className="space-y-1.5 text-sm text-foreground">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                <strong>Head Office:</strong> {siteConfig.address}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span>
                <strong>Factory:</strong> {siteConfig.factoryAddress}
              </span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <img
            src="/images/factory/plant.jpg"
            alt="Softex Sweater Industries plant in Dhaka EPZ, Bangladesh"
            className="aspect-[16/11] w-full rounded-sm border border-border object-cover"
          />
        </div>
      </header>

      {/* Mission & Vision */}
      <section className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Mission &amp; Vision
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Three Interrelated Pillars
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {siteConfig.missionPillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-sm border border-border-subtle bg-surface-elevated p-7"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                0{idx + 1} · Pillar
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Softex */}
      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Award,
            title: "Proven European Track Record",
            text: "Over three decades exporting fine-gauge, intarsia, and jacquard sweaters to demanding European and international retailers.",
          },
          {
            icon: Users,
            title: "850+ Trained Team & Management",
            text: "80+ experienced supervisors, section-in-charges, and managers provide hands-on control even under tight seasonal lead times.",
          },
          {
            icon: ShieldCheck,
            title: "Compliance & Worker Welfare",
            text: "ACCORD-recognized safety, zero-tolerance child labor policy, regular fire drills, and 3 on-duty medical doctors on site.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-sm border border-border-subtle bg-surface p-7"
          >
            <item.icon className="h-6 w-6 text-accent" />
            <h2 className="mt-4 font-display text-lg font-semibold text-foreground">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </section>

      {/* Company Profile Video */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Video Tour
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Company Profile Video
          </h2>
        </div>
        <div className="overflow-hidden rounded-sm border border-border bg-foreground">
          <iframe
            src={siteConfig.videoUrl}
            title="Softex Sweater Industries Company Profile Video"
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      <section className="rounded-sm border border-border-subtle bg-surface p-8 lg:flex lg:items-center lg:justify-between lg:p-10">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Planning your next sweater collection?
          </h2>
          <p className="mt-2 text-sm text-muted">
            Contact Mr. Md Rezwan Selim and the Softex merchandising team for
            costing, yarns, and production schedules.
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
