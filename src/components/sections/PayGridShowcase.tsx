"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import { PAYGRID_DISPLAY_HOST, PAYGRID_URL } from "@/data/site";
import { PAYGRID_SCREENS, type PayGridScreen } from "@/data/products";

/**
 * Minimalist light-theme PayGrid product viewer with pill tabs and real screenshots.
 */
export function PayGridShowcase() {
  const [activeId, setActiveId] = useState<PayGridScreen["id"]>("dashboard");
  const prefersReducedMotion = useReducedMotion();

  const currentScreen =
    PAYGRID_SCREENS.find((screen) => screen.id === activeId) ??
    PAYGRID_SCREENS[0];

  return (
    <div className="space-y-5">
      {/* Clean Pill Tab Bar */}
      <div
        role="tablist"
        aria-label="PayGrid screens"
        className="flex flex-wrap gap-2"
      >
        {PAYGRID_SCREENS.map((screen) => {
          const isActive = screen.id === activeId;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`paygrid-screen-${screen.id}`}
              id={`paygrid-tab-${screen.id}`}
              onClick={() => setActiveId(screen.id)}
              className={`btn-press inline-flex min-h-10 items-center rounded-full px-4 py-2 text-xs font-medium sm:text-sm ${
                isActive
                  ? "bg-brand-green-deep font-semibold text-ink-on-dark"
                  : "border border-border-subtle bg-surface-white text-ink-muted hover:border-border-strong hover:text-ink-primary"
              }`}
            >
              {screen.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Crisp Light Browser Frame */}
      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-white shadow-lg shadow-brand-charcoal/[0.04]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-surface-mist px-4 py-3 sm:px-5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-brown" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand-green" />
          </div>

          <a
            href={PAYGRID_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-white px-3.5 py-1 text-xs font-medium text-ink-primary transition-colors hover:border-brand-green hover:text-brand-green"
          >
            <Globe className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
            <span>{PAYGRID_DISPLAY_HOST}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <span className="hidden text-xs font-medium text-ink-muted sm:inline">
            {currentScreen.audience}
          </span>
        </div>

        {/* Real PayGrid Screenshot */}
        <div
          id={`paygrid-screen-${currentScreen.id}`}
          role="tabpanel"
          aria-labelledby={`paygrid-tab-${currentScreen.id}`}
          className="relative aspect-[1024/520] w-full bg-surface-white"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative h-full w-full"
            >
              <Image
                src={currentScreen.image}
                alt={currentScreen.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1216px"
                priority={currentScreen.id === "dashboard"}
                className="object-contain object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
