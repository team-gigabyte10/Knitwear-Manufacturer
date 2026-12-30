"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ClipboardList, ArrowRight } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { useQuote } from "./QuoteContext";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, openDrawer } = useQuote();

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-foreground text-background text-xs font-semibold tracking-wider">
            LL
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-[0.14em] text-foreground">
              {siteConfig.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
              OEM · ODM Knitwear
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openDrawer}
            className="relative inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-elevated px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground"
            aria-label="Open quote list"
          >
            <ClipboardList className="h-4 w-4 text-accent" />
            <span className="hidden sm:inline">Quote List</span>
            {items.length > 0 && (
              <span className="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-semibold text-background">
                {items.length}
              </span>
            )}
          </button>

          <Link
            href="/contact"
            className="hidden items-center gap-1.5 rounded-sm bg-foreground px-4 py-2 text-xs font-medium uppercase tracking-wider text-background transition-colors hover:bg-accent sm:inline-flex"
          >
            Request a Quote
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-foreground lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border-subtle bg-background px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-foreground px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-background"
            >
              Request a Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
