import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Printer } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-background/75">
              {siteConfig.description}
            </p>
            <p className="text-xs text-background/55">
              GRS · GOTS · OCS · RCS · ACCORD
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
              Head Office &amp; Factory
            </h3>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-background/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span>
                  <strong className="text-background">Head Office:</strong>{" "}
                  {siteConfig.address}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span>
                  <strong className="text-background">Factory:</strong>{" "}
                  {siteConfig.factoryAddress}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-background/60">
              Management Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-background/80">
              <li className="text-xs font-medium text-background">
                {siteConfig.contactPerson}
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
                <Printer className="h-4 w-4 shrink-0 text-accent" />
                <span>Fax: {siteConfig.fax}</span>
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
