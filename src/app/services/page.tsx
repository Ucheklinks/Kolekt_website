import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PAYGRID_URL } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "IT consultancy services from Kolekt Systems Limited: Custom Software Development, Financial Technology Solutions, API Integrations, Business Automation, Consulting, and Support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="IT Consultancy"
        title="Technology Services Built to Scale."
        description="Practical engineering, payment systems, integrations, and technical advisory."
        breadcrumb="Services"
      />

      {/* Quick Anchor Bar */}
      <section className="border-b border-border-subtle bg-surface-white py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex min-h-9 items-center rounded-lg border border-border-subtle bg-surface-warm px-3 py-1.5 text-xs font-medium text-ink-body transition-colors hover:border-brand-green hover:bg-brand-green-tint hover:text-brand-green"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Concise Service Blocks */}
      <section className="bg-surface-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl divide-y divide-border-subtle px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const isBrown = index % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 grid grid-cols-1 gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        isBrown
                          ? "bg-brand-brown-tint text-brand-brown"
                          : "bg-brand-green-tint text-brand-green"
                      }`}
                    >
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </span>
                    <h2 className="font-display text-2xl font-bold text-ink-primary">
                      {service.title}
                    </h2>
                  </div>

                  <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>

                  <div className="mt-5">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(service.title)}`}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:text-brand-brown"
                    >
                      <span>Discuss this service</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface-warm px-4 py-3 text-sm font-medium text-ink-primary"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isBrown ? "text-brand-brown" : "text-brand-green"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CTASection
        headline="Need technical support on an upcoming initiative?"
        supportingText="Tell us what you are building and our consultancy team will help chart the right architecture."
        secondaryLabel="Explore PayGrid"
        secondaryHref={PAYGRID_URL}
      />
    </>
  );
}
