import React from "react";
import Link from "next/link";
import Image from "next/image";

interface CTASectionProps {
  headline?: string;
  supportingText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * Editorial closing CTA section modeled directly on the reference layout:
 * subtle top bar ("Start the Conversation" / "©2026"), circular photographic
 * duet on the left, bold minimal headline and pill button on the right.
 */
export function CTASection({
  headline = "Great Software Doesn't Ask Teams To Adapt.",
  supportingText = "Tell us about your operations or explore PayGrid. We'll help build what comes next.",
  ctaLabel = "Start a Project",
  ctaHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="border-t border-border-subtle bg-surface-warm">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-4 text-sm font-medium text-ink-primary">
          <span>Start the Conversation</span>
          <span className="font-display text-xs font-semibold text-ink-muted">
            ©2026
          </span>
        </div>

        {/* Two-Column Editorial Split with Circular Photos */}
        <div className="grid grid-cols-1 items-center gap-10 pt-12 md:grid-cols-12 md:gap-0">
          {/* Left: Signature Circular Photo Pair */}
          <div className="flex items-center gap-4 md:col-span-5 md:border-r md:border-border-subtle md:pr-10">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-surface-white shadow-sm sm:h-36 sm:w-36">
              <Image
                src="/images/engineering-culture.jpg"
                alt="Kolekt Systems Limited consultancy and engineering team"
                fill
                sizes="144px"
                className="object-cover object-[35%_35%]"
              />
            </div>
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-surface-white shadow-sm sm:h-36 sm:w-36">
              <Image
                src="/images/industry-fintech.jpg"
                alt="Modern financial technology environment"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Crisp Statement & Pill CTA */}
          <div className="md:col-span-7 md:pl-12 lg:pl-16">
            <h2 className="max-w-md font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:leading-[1.12]">
              {headline}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
              {supportingText}
            </p>
            <div className="mt-7">
              <Link
                href={ctaHref}
                className="btn-press inline-flex min-h-11 items-center justify-center rounded-full bg-brand-green-deep px-7 py-3 text-sm font-semibold text-ink-on-dark hover:bg-brand-green"
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
