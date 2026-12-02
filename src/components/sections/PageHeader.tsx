import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-surface-white">
      <div
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs font-medium text-ink-muted"
        >
          <Link href="/" className="transition-colors hover:text-brand-green">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-ink-primary" aria-current="page">
            {breadcrumb}
          </span>
        </nav>

        <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl lg:leading-[1.08]">
          {title}
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
