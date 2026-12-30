"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Layers, Plus, Check } from "lucide-react";
import type { ManufacturerPageData } from "@/data/manufacturers";
import { useQuote } from "./QuoteContext";
import { FaqAccordion } from "./FaqAccordion";
import { ProductRangeGuideLinks } from "./ProductRangeGuideLinks";
import { OrderReviewLinks } from "./OrderReviewLinks";
import { RelatedGuidesBar } from "./RelatedGuidesBar";

export function ManufacturerPageView({ data }: { data: ManufacturerPageData }) {
  const { addItem, hasItem } = useQuote();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/production-process" className="hover:text-foreground">
              Production Process
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-foreground">{data.title}</li>
        </ol>
      </nav>

      {/* Hero */}
      <header className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {data.kicker}
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {data.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted">
            {data.heroIntro}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-3 py-1.5 text-foreground">
              <Layers className="h-3.5 w-3.5 text-accent" />
              Gauges {data.gauges}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-3 py-1.5 text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-sage" />
              AQL 1.5 Independent QA
            </span>
            <span className="rounded-sm border border-border bg-surface px-3 py-1.5 text-muted">
              GRS · GOTS · OCS · RCS
            </span>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-background transition-colors hover:bg-accent"
            >
              Request a Quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground"
            >
              Browse All Styles
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-sm border border-border bg-surface">
            <img
              src={data.heroImage}
              alt={data.title}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Reference Styles for Development Brief */}
      <section className="space-y-5">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Development Brief
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Reference styles for your development brief
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Use these references to discuss construction and appearance. Yarn,
            colors, sizes, price, and availability are confirmed for each
            project.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.referenceStyles.map((style) => {
            const quoteKey = style.slug ?? `${data.slug}-${style.code.toLowerCase()}`;
            const inQuote = hasItem(quoteKey);

            return (
              <article
                key={style.code}
                className="group flex flex-col overflow-hidden rounded-sm border border-border-subtle bg-surface-elevated transition-colors hover:border-foreground"
              >
                <Link
                  href={style.slug ? `/products/${style.slug}` : "/contact"}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-surface"
                >
                  <img
                    src={style.image}
                    alt={`${style.code} · ${style.name}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-background/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
                    {style.gauge}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-4">
                  <Link
                    href={style.slug ? `/products/${style.slug}` : "/contact"}
                    className="font-display text-base font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors group-hover:text-accent group-hover:decoration-accent"
                  >
                    {style.code} · {style.name}
                  </Link>
                  <p className="mt-1 text-xs text-muted">{style.yarn}</p>

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          slug: quoteKey,
                          code: style.code,
                          name: style.name,
                          categoryLabel: data.title,
                          gauge: style.gauge,
                          image: style.image,
                        })
                      }
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-sm px-3 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                        inQuote
                          ? "bg-sage text-white"
                          : "border border-border bg-background text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
                      }`}
                    >
                      {inQuote ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Added to Quote List
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          Add to Quote List
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Production Overview + Quotation Checklist */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-sm border border-border-subtle bg-surface-elevated p-6 sm:p-8 flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Manufacturing Scope
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-foreground sm:text-2xl">
            Production overview
          </h2>
          <dl className="mt-5 divide-y divide-border-subtle border-y border-border-subtle text-sm">
            {data.productionOverview.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted sm:col-span-4">
                  {row.label}
                </dt>
                <dd className="text-sm text-foreground sm:col-span-8">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 rounded-sm border border-border bg-surface p-6 sm:p-8 flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            RFQ Preparation
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-foreground sm:text-2xl">
            {data.quotationChecklist.heading}
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            {data.quotationChecklist.intro}
          </p>

          <ol className="mt-5 space-y-3.5">
            {data.quotationChecklist.items.map((item, idx) => (
              <li
                key={item.title}
                className="flex items-start gap-3.5 rounded-sm border border-border-subtle bg-surface-elevated p-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-foreground text-[10px] font-semibold text-background">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-auto pt-5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground underline underline-offset-4 hover:text-accent"
            >
              Start RFQ with this checklist
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities + Yarns & Trims */}
      <section className="grid gap-6 rounded-sm border border-border-subtle bg-surface p-7 sm:p-9 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Construction &amp; Knitting Capabilities
          </h2>
          <ul className="space-y-2.5 text-sm text-foreground">
            {data.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Yarns, Trims &amp; Private-Label Finishing
          </h2>
          <ul className="space-y-2.5 text-sm text-foreground">
            {data.yarnsAndTrims.map((yt) => (
              <li key={yt} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{yt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Quick Answers
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-foreground">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion items={data.faqs} />
      </section>

      <ProductRangeGuideLinks />
      <OrderReviewLinks compact />
      <RelatedGuidesBar currentPath={`/${data.slug}`} />
    </div>
  );
}
