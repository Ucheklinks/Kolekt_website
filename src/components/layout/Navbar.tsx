"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS } from "@/data/site";
import { KolektLogo } from "@/components/ui/Logo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const topLinks = NAV_ITEMS.filter((i) => i.href !== "/contact");

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-surface-white transition-shadow duration-200 ${
        scrolled ? "shadow-xs" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Kolekt Systems Limited Home"
          className="rounded-md py-1"
        >
          <KolektLogo variant="dark" />
        </Link>

        {/* Centered Editorial Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {topLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "font-semibold text-brand-green"
                    : "text-ink-muted hover:text-ink-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#faq"
            className="rounded-full px-4 py-2 text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-ink-primary"
          >
            FAQ
          </Link>
        </nav>

        {/* Pill Action Pair */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/contact"
            className="btn-press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border-subtle bg-surface-white px-4 py-2 text-xs font-semibold text-ink-primary hover:border-brand-green hover:text-brand-green"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Contact</span>
          </Link>

          <Link
            href="/contact"
            className="btn-press inline-flex min-h-10 items-center justify-center rounded-full bg-brand-green-deep px-5 py-2 text-xs font-semibold text-ink-on-dark hover:bg-brand-green"
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle text-ink-primary transition-colors hover:bg-surface-warm md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Subtle Brand Gradient Hairline Accent */}
      <div
        className="brand-hairline-accent h-[2px] w-full opacity-55"
        aria-hidden="true"
      />

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-border-subtle bg-surface-white md:hidden"
          >
            <div className="space-y-1 px-4 pb-6 pt-4 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center rounded-xl px-4 py-2.5 text-base font-medium ${
                      isActive
                        ? "bg-brand-green-soft font-semibold text-brand-green"
                        : "text-ink-body hover:bg-surface-warm"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 w-full items-center justify-center rounded-full bg-brand-green-deep px-5 py-3 text-sm font-semibold text-ink-on-dark"
                >
                  Start a Project
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
