import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { FLAGSHIP_PRODUCT, PAYGRID_SCREENS } from "@/data/products";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PayGridLogo } from "@/components/ui/Logo";
import { PayGridShowcase } from "@/components/sections/PayGridShowcase";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Products — PayGrid",
  description:
    "Discover PayGrid, Kolekt Systems Limited's pioneer payment collection and financial management application for schools, businesses, and institutions.",
};

const GALLERY_SCREENS = PAYGRID_SCREENS.filter((s) =>
  ["guardian-portal", "wallets", "settlements", "ledger"].includes(s.id)
);

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pioneer Application"
        title="PayGrid by Kolekt."
        description="Digital payment collection, wallet management, automated reconciliation, and financial reporting for schools, businesses, and institutions."
        breadcrumb="Products"
      />

      {/* Interactive Real PayGrid Showcase */}
      <section className="border-b border-border-subtle bg-surface-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <PayGridLogo variant="dark" size="lg" />

            <div className="flex flex-wrap gap-3">
              <a
                href={FLAGSHIP_PRODUCT.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green-deep px-6 py-2.5 text-sm font-semibold text-ink-on-dark hover:bg-brand-green"
              >
                <span>Discover PayGrid</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact?subject=PayGrid%20Demo"
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-surface-white px-6 py-2.5 text-sm font-semibold text-ink-primary hover:border-brand-brown hover:text-brand-brown"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <PayGridShowcase />

          {/* Clean Capabilities Strip */}
          <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FLAGSHIP_PRODUCT.capabilities.map((cap, idx) => (
              <div
                key={cap}
                className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface-warm px-4 py-3.5 text-sm font-medium text-ink-primary"
              >
                <Check
                  className={`h-4 w-4 shrink-0 ${
                    idx % 3 === 1 ? "text-brand-brown" : "text-brand-green"
                  }`}
                  aria-hidden="true"
                />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual-Sided App Gallery */}
      <section className="border-b border-border-subtle bg-surface-warm py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="App Screens"
            title="Built for Finance Teams and Payers."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {GALLERY_SCREENS.map((screen) => (
              <div
                key={screen.id}
                className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-white"
              >
                <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
                  <h3 className="font-display text-sm font-bold text-ink-primary">
                    {screen.label}
                  </h3>
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                      screen.audience === "Student / Guardian Portal"
                        ? "bg-brand-brown-tint text-brand-brown"
                        : "bg-brand-green-tint text-brand-green"
                    }`}
                  >
                    {screen.audience}
                  </span>
                </div>
                <div className="relative aspect-[1024/520] w-full bg-surface-white">
                  <Image
                    src={screen.image}
                    alt={screen.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain object-top"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Uses PayGrid */}
      <section className="border-b border-border-subtle bg-surface-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Audience"
            title="Designed for Schools, Businesses, and Institutions."
            accent="brown"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FLAGSHIP_PRODUCT.targetUsers.map((target) => (
              <div
                key={target.segment}
                className="rounded-2xl border border-border-subtle bg-surface-warm p-6"
              >
                <h3 className="font-display text-base font-bold text-ink-primary">
                  {target.segment}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {target.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
