import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const allGuides = [
  {
    label: "Women's sweater manufacturer in Bangladesh for private-label collections",
    href: "/womens-sweater-manufacturer",
  },
  {
    label: "Men's knitwear manufacturer in Bangladesh for private-label brands",
    href: "/mens-knitwear-manufacturer",
  },
  {
    label: "Custom cardigan manufacturer in Bangladesh for women's and men's ranges",
    href: "/cardigan-manufacturer",
  },
  {
    label: "Custom beanie manufacturer in Bangladesh for private-label brands",
    href: "/custom-beanie-manufacturer",
  },
  {
    label: "Knitted hat and scarf manufacturer for private-label collections",
    href: "/knitwear-accessories-manufacturer",
  },
  {
    label: "Practical knitwear production for focused order quantities",
    href: "/services",
  },
  {
    label: "A clear knitwear production process from knitting to shipment",
    href: "/production-process",
  },
  {
    label: "Practical quality control at the key production stages",
    href: "/quality-control",
  },
];

export function RelatedGuidesBar({ currentPath }: { currentPath?: string }) {
  const items = allGuides.filter((item) => item.href !== currentPath);

  return (
    <section
      aria-label="Related manufacturing guides"
      className="space-y-3 border-t border-border-subtle pt-8"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
        Explore More Guides
      </p>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:border-foreground hover:bg-foreground hover:text-background hover:no-underline"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-3 w-3 shrink-0 text-muted transition-colors group-hover:text-background" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
