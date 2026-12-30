import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-background text-foreground text-xs font-semibold tracking-wider">
                LL
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-base font-semibold tracking-[0.14em]">
                  {siteConfig.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-background/60">
                  OEM · ODM Knitwear
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-background/75">
              {siteConfig.description}
            </p>
            <p className="text-xs text-background/55">
              Incoterms: {siteConfig.incoterms.join(" · ")}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-background/60">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-background/80 transition-colors hover:text-white"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-background/60">
              Product Lines
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-background/80">
              <li>
                <Link href="/products?category=sweaters" className="hover:text-white">
                  Men&apos;s &amp; Women&apos;s Sweaters
                </Link>
              </li>
              <li>
                <Link href="/products?category=cardigans" className="hover:text-white">
                  Custom Cardigans
                </Link>
              </li>
              <li>
                <Link href="/products?category=dresses" className="hover:text-white">
                  Ribbed Knit Dresses
                </Link>
              </li>
              <li>
                <Link href="/products?category=accessories" className="hover:text-white">
                  Hats, Beanies &amp; Scarves
                </Link>
              </li>
              <li>
                <Link href="/products?category=cashmere" className="hover:text-white">
                  Cashmere Collection
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-background/60">
              Factory Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-background/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp: {siteConfig.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/15 pt-6 text-xs text-background/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName} All rights reserved.
          </p>
          <p>{siteConfig.businessHours}</p>
        </div>
      </div>
    </footer>
  );
}
