import React from "react";
import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { RfqForm } from "@/components/RfqForm";

export const metadata: Metadata = {
  title: "Contact & Request a Quote (RFQ)",
  description:
    "Request a factory-direct OEM/ODM knitwear quote. Share your tech pack, reference styles, quantities, and destination port for pricing within 1 business day.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="max-w-3xl pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Request a Quotation
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Contact Our Merchandising Team
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Tell us about your upcoming knitwear styles, quantities, and target
          delivery date. We reply within 1 business day with costing options and
          a clear sampling schedule.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RfqForm />
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-sm border border-border-subtle bg-surface p-6 space-y-5">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Direct Channels
            </h2>
            <ul className="space-y-4 text-sm">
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
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">WhatsApp</p>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground hover:text-accent"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Factory Address</p>
                  <p className="text-foreground">{siteConfig.address}</p>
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
              Checklist for Faster Quotes
            </h2>
            <ul className="space-y-2 text-xs text-muted">
              {[
                "Tech pack, sketch, or clear reference photos",
                "Quantity breakdown per style & color",
                "Preferred fiber (or target FOB price)",
                "Custom woven labels, hangtags, or packaging",
                "Destination country / port & target delivery",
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
