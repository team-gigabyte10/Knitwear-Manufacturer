import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";

export const metadata: Metadata = {
  title: "Reference Knitwear Catalog",
  description:
    "Browse customizable OEM/ODM sweater, cardigan, knit dress, beanie, and scarf reference styles. Filter by gauge, yarn fiber, and gender.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 border-b border-border-subtle pb-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Build-to-Order Catalog
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Reference Knitwear Styles
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Every style below is produced to order. Add silhouettes to your
            Quote List to request custom yarn pricing, lab-dip options, and
            private-label packaging.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-foreground px-5 py-3 text-xs font-semibold uppercase tracking-wider text-background hover:bg-accent"
        >
          Send Your Own Tech Pack
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10">
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-muted">
              Loading catalog filters...
            </div>
          }
        >
          <ProductCatalogClient />
        </Suspense>
      </div>
    </div>
  );
}
