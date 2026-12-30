import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, Printer, MapPin, Clock, User, CheckCircle2, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { RfqForm } from "@/components/RfqForm";

export const metadata: Metadata = {
  title: "Contact & Request a Quote (RFQ)",
  description:
    "Contact Softex Sweater Industries (Pvt.) Ltd. — Gulshan 2 Head Office and Dhaka EPZ Factory, Bangladesh. Request a quote for fine-gauge, intarsia, and jacquard sweaters.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="max-w-3xl pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Request a Quotation
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Contact Softex Sweater Industries
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Tell us about your upcoming sweater styles, quantities, yarn
          composition, and target delivery date. Our merchandising team responds
          promptly with pricing and sampling lead times.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RfqForm />
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-sm border border-border-subtle bg-surface p-6 space-y-5">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Direct Contact
            </h2>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Key Contact</p>
                  <p className="font-medium text-foreground">{siteConfig.contactPerson}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-foreground hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Telephone</p>
                  <p className="font-medium text-foreground">{siteConfig.phone}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Printer className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Fax</p>
                  <p className="text-foreground">{siteConfig.fax}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Head Office</p>
                  <p className="text-foreground">{siteConfig.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Factory Plant</p>
                  <p className="text-foreground">{siteConfig.factoryAddress}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Hours</p>
                  <p className="text-foreground">{siteConfig.businessHours}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-sm border border-border-subtle bg-surface-elevated p-6 space-y-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Need a Specific Department?
            </h2>
            <p className="text-xs leading-relaxed text-muted">
              Message leadership, merchandising, sample development, AQL 1.5 QA &amp; compliance, production planning, or export directly.
            </p>
            <Link
              href="/team"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent hover:text-foreground"
            >
              Contact Our Team
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-sm border border-border-subtle bg-surface-elevated p-6 space-y-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Checklist for Faster Quotes
            </h2>
            <ul className="space-y-2 text-xs text-muted">
              {[
                "Style code, tech pack, or clear reference photos",
                "Quantity breakdown per style & color",
                "Yarn count / blend (e.g., 20/2, 32/2, 40/2 cotton)",
                "Embroidery, appliqué, badges, or zipper pullers",
                "Destination country / port & target delivery date",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
