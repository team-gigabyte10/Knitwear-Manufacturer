import React from "react";
import Link from "next/link";
import { ArrowRight, Workflow, ShieldCheck, ClipboardCheck } from "lucide-react";

const reviewItems = [
  {
    href: "/production-process",
    step: "01 · Workflow",
    title: "Knitting-to-Shipment Process",
    description:
      "Review our 6-stage workflow across computerized knitting, linking, washing, and export packing.",
    icon: Workflow,
  },
  {
    href: "/quality-control",
    step: "02 · Quality",
    title: "Garment Quality Checks",
    description:
      "Inspect our independent 20-person QA team, AQL 1.5 audits, SAFQ 70N/90N tests, and needle detection.",
    icon: ShieldCheck,
  },
  {
    href: "/sample-policy",
    step: "03 · Sampling",
    title: "Sample Approval Steps",
    description:
      "Understand how buyer specs, yarn selection, proto samples, and PP approval move into bulk.",
    icon: ClipboardCheck,
  },
];

interface OrderReviewLinksProps {
  currentPath?: string;
  compact?: boolean;
}

export function OrderReviewLinks({
  currentPath,
  compact = false,
}: OrderReviewLinksProps) {
  return (
    <section
      className={
        compact
          ? "rounded-sm border border-border-subtle bg-surface p-6 sm:p-7"
          : "border-t border-border-subtle bg-surface-elevated"
      }
    >
      <div className={compact ? "" : "mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"}>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Buyer Pre-Order Guide
          </p>
          <h2
            className={`mt-1.5 font-display font-semibold tracking-tight text-foreground ${
              compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
            }`}
          >
            What to review before placing an order
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            During sampling, confirm the yarn, stitch structure, fit, and
            measurements. For bulk production, agree on the approved sample,
            inspection requirements, and packing instructions before work begins.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {reviewItems.map((item) => {
            const Icon = item.icon;
            const isCurrent = currentPath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`group flex h-full flex-col justify-between rounded-sm border p-5 transition-all duration-200 ${
                  isCurrent
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background hover:-translate-y-0.5 hover:border-foreground hover:shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-sm ${
                        isCurrent
                          ? "bg-background/15 text-accent"
                          : "bg-surface text-accent"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        isCurrent ? "text-background/70" : "text-muted"
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 font-display text-base font-semibold leading-snug ${
                      isCurrent
                        ? "text-background"
                        : "text-foreground group-hover:text-accent"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isCurrent ? "text-background/75" : "text-muted"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                    isCurrent ? "text-accent" : "text-foreground"
                  }`}
                >
                  <span>{isCurrent ? "Currently viewing" : "Read guide"}</span>
                  {!isCurrent && (
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
