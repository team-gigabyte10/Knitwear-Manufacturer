"use client";

import React from "react";
import Link from "next/link";
import { Plus, Check, ArrowRight } from "lucide-react";
import type { ProductStyle } from "@/data/products";
import { useQuote } from "./QuoteContext";

export function AddToQuoteButton({ product }: { product: ProductStyle }) {
  const { addItem, hasItem } = useQuote();
  const inQuote = hasItem(product.slug);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() =>
          addItem({
            slug: product.slug,
            code: product.code,
            name: product.name,
            categoryLabel: product.categoryLabel,
            gauge: product.gauge,
            image: product.image,
          })
        }
        className={`inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
          inQuote
            ? "bg-sage text-white"
            : "bg-foreground text-background hover:bg-accent"
        }`}
      >
        {inQuote ? (
          <>
            <Check className="h-4 w-4" />
            Added to Quote List
          </>
        ) : (
          <>
            <Plus className="h-4 w-4" />
            Add Style to Quote List
          </>
        )}
      </button>
      <Link
        href="/contact"
        className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface-elevated px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground"
      >
        Request Quote Now
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
