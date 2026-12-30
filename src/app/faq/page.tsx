import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs, type FaqItem } from "@/data/faq";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Buyer Guide & Frequently Asked Questions",
  description:
    "Clear answers on MOQ, sample development timelines, tech packs, bulk production lead times, quality control, private label trims, and shipping terms.",
};

const groups: FaqItem["category"][] = [
  "Orders & MOQ",
  "Sampling & Design",
  "Production & Quality",
  "Shipping & Payment",
];

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Buyer Guide
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Everything you need to know about working with our factory on custom
          OEM and ODM knitwear orders.
        </p>
      </header>

      <div className="space-y-10">
        {groups.map((group) => {
          const groupItems = faqs.filter((f) => f.category === group);
          return (
            <section key={group}>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {group}
              </h2>
              <FaqAccordion items={groupItems} />
            </section>
          );
        })}
      </div>

      <section className="rounded-sm border border-border-subtle bg-surface p-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Have a specific production question?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Our merchandising team responds within 1 business day with pricing,
          lead-time estimates, and yarn recommendations.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-background hover:bg-accent"
        >
          Ask Our Team
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
