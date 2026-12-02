import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Landmark,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { PAYGRID_URL } from "@/data/site";
import { FLAGSHIP_PRODUCT } from "@/data/products";
import { HeroEnter } from "@/components/ui/Motion";
import { PayGridShowcase } from "@/components/sections/PayGridShowcase";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CTASection } from "@/components/sections/CTASection";

const CAPABILITY_BAR = [
  { icon: Code2, label: "Custom Software" },
  { icon: Landmark, label: "PayGrid Payments" },
  { icon: Network, label: "API Integrations" },
  { icon: Workflow, label: "Business Automation" },
  { icon: Compass, label: "IT Advisory" },
  { icon: ShieldCheck, label: "Enterprise Support" },
];

export default function HomePage() {
  return (
    <>
      {/* 1. REFERENCE-INSPIRED EDITORIAL HERO WITH FLOATING CARDS & FULL-BLEED VISUAL */}
      <section className="relative overflow-hidden bg-surface-white">
        {/* Subtle micro-dot texture in upper white canvas */}
        <div
          className="bg-dot-matrix pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-75"
          aria-hidden="true"
        />

        {/* Upper Split Header Row */}
        <div className="relative z-20 mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-0 lg:pt-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Pill Badge + Bold Two-Line Headline */}
            <div className="lg:col-span-7 lg:pb-12">
              <HeroEnter delay={0.08}>
                <h1 className="hero-headline mt-5 font-display font-bold text-ink-primary">
                  IT Consultancy for
                  <br />
                  Modern Businesses.
                </h1>
              </HeroEnter>

              <HeroEnter delay={0.14}>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green-deep px-6 py-2.5 text-sm font-semibold text-ink-on-dark hover:bg-brand-green"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={PAYGRID_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border-strong bg-surface-white px-5 py-2.5 text-sm font-semibold text-ink-primary hover:border-brand-brown hover:text-brand-brown"
                  >
                    <span>Explore PayGrid</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </HeroEnter>
            </div>

            {/* Right: Single Floating Frosted Card Aligned to Right Edge & Overlapping Hero Photo */}
            <div className="lg:col-span-5 lg:flex lg:justify-end lg:-mb-14">
              <HeroEnter delay={0.14} className="w-full max-w-md">
                <div className="frosted-card flex flex-col justify-between rounded-2xl border border-border-subtle p-6 shadow-lg shadow-brand-charcoal/[0.06]">
                  <p className="text-[15px] leading-relaxed text-ink-body">
                    &ldquo;Technology that moves business—reliable software,
                    clean integrations, and practical systems built for real
                    operations.&rdquo;
                  </p>
                </div>
              </HeroEnter>
            </div>
          </div>
        </div>

        {/* Full-Bleed Wide Editorial Hero Photograph */}
        <div className="relative z-10 w-full overflow-hidden border-y border-border-subtle bg-surface-warm">
          <div className="relative h-[300px] w-full sm:h-[420px] lg:h-[500px]">
            <Image
              src="/images/engineering-culture.jpg"
              alt="Kolekt Systems Limited IT consultancy and engineering studio"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_30%]"
            />
          </div>
        </div>

        {/* Clean Monochrome Capability Strip (replaces fake client logos) */}
        <div className="border-b border-border-subtle bg-surface-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-6 sm:px-6 lg:px-8">
            {CAPABILITY_BAR.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted sm:text-sm"
                >
                  <Icon
                    className="h-4 w-4 text-ink-subtle"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE TWO-TONE OVERSIZED EDITORIAL ABOUT STATEMENT */}
      <section className="bg-surface-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Hairline Meta Row */}
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <span className="font-display text-sm font-semibold text-ink-primary">
              About Us
            </span>
            <div className="flex flex-col items-end">
              <span className="font-display text-xs font-semibold text-ink-primary">
                ©2026
              </span>
              <span
                className="brand-hairline-accent mt-1.5 block h-0.5 w-16 rounded-full"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Oversized Two-Tone Editorial Paragraph */}
          <p className="editorial-statement mt-12 max-w-5xl font-display font-semibold text-ink-primary">
            Most IT firms only deliver code. We engineer systems that move
            businesses, payments, and decisions.{" "}
            <span className="text-ink-subtle">
              Kolekt pairs practical IT advisory with disciplined
              engineering—removing operational friction and delivering
              dependable systems built for everyday scale.
            </span>
          </p>
        </div>
      </section>

      {/* 3. ASYMMETRIC BENTO GRID (ECHOING REFERENCE UPPER-RIGHT CARDS) */}
      <section className="border-t border-border-subtle bg-surface-mist py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-brand-green">
                What We Build
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink-primary sm:text-4xl">
                Consultancy &amp; Pioneer Software.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-brown"
            >
              <span>All services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 3-Column Bento Grid: White Cards + Deep Forest Green Card + Soft Green Tint Card */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {/* Row 1, Col 1: White Card */}
            <Link
              href="/services#custom-software"
              className="card-lift flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-white p-7"
            >
              <div>
                <p className="text-xs font-semibold text-brand-green">
                  Engineering
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-ink-primary">
                  Custom Software Development
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Web, mobile, and enterprise applications tailored around how
                  your organisation works.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-primary">
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            {/* Row 1, Col 2: Signature Deep Forest Green Card with Embedded Visual */}
            <a
              href={FLAGSHIP_PRODUCT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-lift group flex flex-col justify-between overflow-hidden rounded-2xl bg-brand-green-deep p-5 text-ink-on-dark"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-surface-white">
                <Image
                  src="/images/paygrid/guardian-portal.jpg"
                  alt="PayGrid student and guardian portal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-5 flex items-end justify-between gap-3 px-1">
                <div>
                  <p className="text-xs font-medium text-ink-on-dark-muted">
                    Pioneer Application
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink-on-dark">
                    PayGrid
                  </h3>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-green-tint text-brand-green-deep transition-transform group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </a>

            {/* Row 1, Col 3: White Card */}
            <Link
              href="/services#fintech-solutions"
              className="card-lift flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-white p-7"
            >
              <div>
                <p className="text-xs font-semibold text-brand-brown">
                  Financial Technology
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-ink-primary">
                  Payment &amp; Ledger Systems
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Digital payment rails, institutional wallets, reconciliation,
                  and settlement tracking.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-primary">
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            {/* Row 2, Col 1: Signature Soft Green-Tint Card with Photo */}
            <Link
              href="/services#digital-platforms"
              className="card-lift flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-green-border bg-brand-green-tint p-5"
            >
              <div className="px-1">
                <p className="text-xs font-semibold text-brand-green-deep">
                  Sectors We Serve
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-brand-green-deep">
                  Education, Finance &amp; Enterprise
                </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  We partner with institutions in education, finance, and large
                  enterprises to engineer digital platforms that scale with
                  their operational demands.   
                </p>
              </div>
            </Link>

            {/* Row 2, Col 2: White Card */}
            <Link
              href="/services#business-automation"
              className="card-lift flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-white p-7"
            >
              <div>
                <p className="text-xs font-semibold text-brand-green">
                  Automation &amp; APIs
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-ink-primary">
                  Integrations &amp; Workflow Automation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Connect portals, payment gateways, and reporting tools to
                  remove manual handoffs.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-primary">
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            {/* Row 2, Col 3: White Card */}
            <Link
              href="/services#technology-consulting"
              className="card-lift flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-white p-7"
            >
              <div>
                <p className="text-xs font-semibold text-brand-brown">
                  Advisory &amp; Stewardship
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-ink-primary">
                  IT Consulting &amp; Long-Term Support
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Architecture guidance, digital transformation strategy, and
                  dependable post-launch care.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-primary">
                <span>Explore</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. REFERENCE-MATCHED SPLIT FAQ ACCORDION */}
      <FaqAccordion />

    </>
  );
}
