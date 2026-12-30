import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Layers, Scale, Package } from "lucide-react";
import { products } from "@/data/products";
import { AddToQuoteButton } from "@/components/AddToQuoteButton";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Style Not Found" };
  return {
    title: `${product.name} (${product.code})`,
    description: product.summary,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Catalog
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-sm border border-border-subtle bg-surface">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {product.code} · {product.categoryLabel} · {product.gender}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {product.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-sm border border-border-subtle bg-surface p-4 text-xs sm:grid-cols-4">
            <div>
              <span className="flex items-center gap-1 text-muted">
                <Layers className="h-3.5 w-3.5 text-accent" />
                Gauge
              </span>
              <p className="mt-1 font-semibold text-foreground">{product.gauge}</p>
            </div>
            <div>
              <span className="flex items-center gap-1 text-muted">
                <Scale className="h-3.5 w-3.5 text-accent" />
                Weight
              </span>
              <p className="mt-1 font-semibold text-foreground">{product.weight}</p>
            </div>
            <div>
              <span className="flex items-center gap-1 text-muted">
                <Package className="h-3.5 w-3.5 text-accent" />
                MOQ
              </span>
              <p className="mt-1 font-semibold text-foreground">{product.moq}</p>
            </div>
            <div>
              <span className="flex items-center gap-1 text-muted">
                <Clock className="h-3.5 w-3.5 text-accent" />
                Sample
              </span>
              <p className="mt-1 font-semibold text-foreground">{product.sampleTime}</p>
            </div>
          </div>

          <div className="border-t border-border-subtle pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Reference Yarn Composition
            </h2>
            <p className="mt-1.5 text-sm text-muted">{product.yarn}</p>
          </div>

          <div className="border-t border-border-subtle pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Construction &amp; Finishing
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-border-subtle pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
              Private Label &amp; Customization Options
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {product.customizations.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <AddToQuoteButton product={product} />
          </div>
        </div>
      </div>

      <section className="mt-20 border-t border-border-subtle pt-14">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Other Reference Styles
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
