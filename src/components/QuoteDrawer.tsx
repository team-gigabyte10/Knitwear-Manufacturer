"use client";

import React from "react";
import Link from "next/link";
import { X, Trash2, ArrowRight, ClipboardList } from "lucide-react";
import { useQuote } from "./QuoteContext";

export function QuoteDrawer() {
  const { items, isOpen, closeDrawer, removeItem, clearItems } = useQuote();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Quote List">
      <div
        className="fixed inset-0 bg-foreground/40 backdrop-blur-[1px]"
        onClick={closeDrawer}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-background shadow-2xl border-l border-border">
        <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-accent" />
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Quote Reference List ({items.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-sm p-1 text-muted hover:bg-surface hover:text-foreground"
            aria-label="Close quote list"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ClipboardList className="h-10 w-10 text-border" />
              <p className="mt-3 text-sm font-medium text-foreground">
                Your quote list is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-muted">
                Browse our reference styles and add any silhouettes you want to customize for pricing and sampling.
              </p>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="mt-5 inline-flex items-center gap-1.5 rounded-sm bg-foreground px-4 py-2 text-xs font-medium uppercase tracking-wider text-background hover:bg-accent"
              >
                Browse Styles
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.slug}
                  className="flex items-center gap-3 rounded-sm border border-border-subtle bg-surface-elevated p-2.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-14 shrink-0 rounded-sm object-cover bg-surface"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-accent">
                      {item.code} · {item.gauge}
                    </p>
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeDrawer}
                      className="block truncate text-sm font-medium text-foreground hover:text-accent"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-muted">{item.categoryLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="rounded-sm p-1.5 text-muted hover:bg-surface hover:text-foreground"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border-subtle bg-surface px-5 py-4 space-y-2.5">
            <Link
              href="/contact"
              onClick={closeDrawer}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-foreground px-4 py-3 text-xs font-medium uppercase tracking-wider text-background transition-colors hover:bg-accent"
            >
              Proceed to RFQ Form
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={clearItems}
              className="w-full text-center text-xs text-muted hover:text-foreground"
            >
              Clear selected styles
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
