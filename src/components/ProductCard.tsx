"use client";

import React from "react";
import Link from "next/link";
import { Plus, Check, ArrowUpRight } from "lucide-react";
import type { ProductStyle } from "@/data/products";
import { useQuote } from "./QuoteContext";

export function ProductCard({ product }: { product: ProductStyle }) {
  const { addItem, hasItem } = useQuote();
  const inQuote = hasItem(product.slug);

  const handleToggle = () => {
    addItem({
      slug: product.slug,
      code: product.code,
      name: product.name,
      categoryLabel: product.categoryLabel,
      gauge: product.gauge,
      image: product.image,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-border-subtle bg-surface-elevated transition-colors hover:border-border">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-surface"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-sm bg-background/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
            {product.gauge}
          </span>
          <span className="rounded-sm bg-background/90 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted backdrop-blur-sm">
            {product.gender}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-muted">
          <span>{product.code}</span>
          <span>{product.categoryLabel}</span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 font-display text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-accent"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
          {product.yarn}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border-subtle pt-3.5 mt-4">
          <span className="text-[11px] font-medium text-muted">
            MOQ: {product.moq}
          </span>
          <div className="flex items-center gap-1.5">
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border text-muted transition-colors hover:border-foreground hover:text-foreground"
              aria-label={`View specs for ${product.name}`}
              title="View specifications"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleToggle}
              className={`inline-flex h-8 items-center gap-1 rounded-sm px-2.5 text-[11px] font-medium uppercase tracking-wider transition-colors ${
                inQuote
                  ? "bg-sage text-white"
                  : "bg-foreground text-background hover:bg-accent"
              }`}
            >
              {inQuote ? (
                <>
                  <Check className="h-3 w-3" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3" />
                  Quote
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
