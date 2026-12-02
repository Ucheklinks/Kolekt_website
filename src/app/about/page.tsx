import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PAYGRID_URL } from "@/data/site";
import {
  COMPANY_PROFILE,
  CORE_VALUES,
  OUR_APPROACH,
} from "@/data/company";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kolekt Systems Limited is an IT consultancy building dependable software, digital infrastructure, and our pioneer application, PayGrid.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Kolekt"
        title="An IT consultancy built around practical outcomes."
        description="We advise organisations, engineer reliable software, and build our pioneer payment application, PayGrid."
        breadcrumb="About"
      />

      {/* Who We Are */}
      <section className="border-b border-border-subtle bg-surface-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Who We Are"
                title="Engineering meets business clarity."
              />
              <div className="mt-5 max-w-lg space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  Kolekt Systems Limited combines IT consulting, software engineering,
                  and financial technology to help businesses and institutions
                  simplify operations and scale cleanly.
                </p>
                <p>
                  Alongside bespoke client delivery, we build and operate{" "}
                  <strong className="font-semibold text-ink-primary">
                    PayGrid
                  </strong>
                  —our pioneer payment collection and financial management
                  application.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={PAYGRID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green-deep px-6 py-2.5 text-sm font-semibold text-ink-on-dark hover:bg-brand-green"
                >
                  <span>Explore PayGrid</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/team"
                  className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-surface-white px-6 py-2.5 text-sm font-semibold text-ink-primary hover:border-brand-brown hover:text-brand-brown"
                >
                  <span>Meet the Team</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-warm p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/engineering-culture.jpg"
                    alt="Kolekt Systems Limited team collaborating in a modern studio"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-border-subtle bg-surface-warm py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-green-border bg-surface-white p-8">
              <p className="text-sm font-semibold text-brand-green">
                Our Mission
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-primary">
                {COMPANY_PROFILE.mission}
              </p>
            </div>
            <div className="rounded-2xl border border-brand-brown-border bg-surface-white p-8">
              <p className="text-sm font-semibold text-brand-brown">
                Our Vision
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-primary">
                {COMPANY_PROFILE.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-border-subtle bg-surface-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Core Values" title="How We Operate." />

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value) => (
              <div key={value.title} className="border-t border-border-subtle pt-5">
                <h3 className="font-display text-base font-bold text-ink-primary">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-b border-border-subtle bg-surface-warm py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Approach"
            title="From discovery to dependable operation."
            accent="brown"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {OUR_APPROACH.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl border border-border-subtle bg-surface-white p-6"
              >
                <span className="font-display text-xs font-bold text-brand-green">
                  {phase.step}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-ink-primary">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
