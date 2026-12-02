import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-surface-warm px-4 py-20">
      <div className="mx-auto max-w-md text-center">
        <p className="text-sm font-semibold text-brand-brown">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-ink-primary">
          Page not found.
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Return to the Kolekt Systems Limited homepage.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Link
            href="/"
            className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green-deep px-6 py-2.5 text-sm font-semibold text-ink-on-dark hover:bg-brand-green"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
