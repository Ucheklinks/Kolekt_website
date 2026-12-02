import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  CONTACT_DETAILS,
  NAV_ITEMS,
  SITE_CONFIG,
  SOCIAL_LINKS,
} from "@/data/site";
import { SERVICES } from "@/data/services";
import { FLAGSHIP_PRODUCT } from "@/data/products";
import { KolektLogo } from "@/components/ui/Logo";

/**
 * Clean, airy light editorial footer modeled directly on the reference design.
 */
export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-warm text-ink-muted">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Kolekt Systems Limited Home">
              <KolektLogo variant="dark" />
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-ink-muted sm:text-sm">
              IT consultancy building dependable software, digital systems, and
              our pioneer application, PayGrid.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <span
                  key={social.name}
                  title={social.handle}
                  className="inline-flex h-8 items-center rounded-full border border-border-strong bg-surface-white px-3 text-[11px] font-medium text-ink-muted"
                >
                  {social.name}
                </span>
              ))}
            </div>
          </div>

          {/* Menu */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-wider text-ink-subtle">
              Menu
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-body transition-colors hover:text-brand-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Consultancy & PayGrid */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-wider text-ink-subtle">
              Solutions
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a
                  href={FLAGSHIP_PRODUCT.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-brand-green hover:text-brand-brown"
                >
                  <span>PayGrid App</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              {SERVICES.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-ink-body transition-colors hover:text-brand-green"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Block */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-wider text-ink-subtle">
              Contact
            </h3>
            <p className="mt-3.5 font-display text-sm font-semibold text-ink-primary underline decoration-border-strong underline-offset-4">
              {CONTACT_DETAILS.email.href ? (
                <a
                  href={CONTACT_DETAILS.email.href}
                  className="transition-colors hover:text-brand-green"
                >
                  {CONTACT_DETAILS.email.value}
                </a>
              ) : (
                CONTACT_DETAILS.email.value
              )}
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              {CONTACT_DETAILS.phone.href ? (
                <a
                  href={CONTACT_DETAILS.phone.href}
                  className="transition-colors hover:text-brand-green"
                >
                  {CONTACT_DETAILS.phone.value}
                </a>
              ) : (
                CONTACT_DETAILS.phone.value
              )}
            </p>

            <h3 className="mt-6 text-[11px] font-semibold tracking-wider text-ink-subtle">
              Location
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {CONTACT_DETAILS.office.value}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>{SITE_CONFIG.copyright}</p>
          <p className="text-ink-subtle">
            IT Consultancy · Pioneer of{" "}
            <a
              href={FLAGSHIP_PRODUCT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-green hover:underline"
            >
              PayGrid
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
