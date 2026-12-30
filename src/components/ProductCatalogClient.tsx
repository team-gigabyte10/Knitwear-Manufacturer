"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { categories, products, type GenderTag, type ProductCategorySlug } from "@/data/products";
import { ProductCard } from "./ProductCard";

const yarnOptions = ["All", "Cashmere", "Merino Wool", "Lambswool", "Cotton Blend", "Alpaca / Mohair"] as const;
const genderOptions: ("All" | GenderTag)[] = ["All", "Women", "Men", "Unisex"];

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as ProductCategorySlug | null) ?? "all";
  const paramGender = searchParams.get("gender") as GenderTag | null;
  const initialGender =
    paramGender && genderOptions.includes(paramGender) ? paramGender : "All";

  const [category, setCategory] = useState<string>(initialCategory);
  const [gender, setGender] = useState<string>(initialGender);
  const [yarn, setYarn] = useState<string>("All");
  const [gauge, setGauge] = useState<string>("All");

  const gaugeOptions = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.gauge)));
    return ["All", ...unique.sort((a, b) => parseInt(a) - parseInt(b))];
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (gender !== "All" && p.gender !== gender) return false;
      if (yarn !== "All" && p.yarnFilter !== yarn) return false;
      if (gauge !== "All" && p.gauge !== gauge) return false;
      return true;
    });
  }, [category, gender, yarn, gauge]);

  const hasFilters = category !== "all" || gender !== "All" || yarn !== "All" || gauge !== "All";

  const reset = () => {
    setCategory("all");
    setGender("All");
    setYarn("All");
    setGauge("All");
  };

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-5">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
            category === "all"
              ? "bg-foreground text-background"
              : "border border-border bg-surface-elevated text-muted hover:border-foreground hover:text-foreground"
          }`}
        >
          All Styles ({products.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setCategory(cat.slug)}
            className={`rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
              category === cat.slug
                ? "bg-foreground text-background"
                : "border border-border bg-surface-elevated text-muted hover:border-foreground hover:text-foreground"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-border-subtle bg-surface p-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
            <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
            Filter:
          </span>

          <label className="flex items-center gap-1.5 text-xs">
            <span className="text-muted">Gender</span>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="rounded-sm border border-border bg-surface-elevated px-2.5 py-1.5 text-xs text-foreground"
            >
              {genderOptions.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-1.5 text-xs">
            <span className="text-muted">Yarn</span>
            <select
              value={yarn}
              onChange={(e) => setYarn(e.target.value)}
              className="rounded-sm border border-border bg-surface-elevated px-2.5 py-1.5 text-xs text-foreground"
            >
              {yarnOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-1.5 text-xs">
            <span className="text-muted">Gauge</span>
            <select
              value={gauge}
              onChange={(e) => setGauge(e.target.value)}
              className="rounded-sm border border-border bg-surface-elevated px-2.5 py-1.5 text-xs text-foreground"
            >
              {gaugeOptions.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-muted">
            Showing <strong className="text-foreground">{filtered.length}</strong> reference{" "}
            {filtered.length === 1 ? "style" : "styles"}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 font-medium text-accent hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-sm border border-border-subtle bg-surface-elevated py-16 text-center">
          <p className="font-display text-lg font-semibold text-foreground">
            No reference styles match your filters
          </p>
          <p className="mt-1 text-sm text-muted">
            We develop custom silhouettes from any tech pack or photo—even if not listed here.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 rounded-sm bg-foreground px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-background hover:bg-accent"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
