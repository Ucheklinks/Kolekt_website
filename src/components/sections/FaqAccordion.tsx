"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What services does Kolekt Systems Limited provide?",
    answer:
      "Kolekt is an IT consultancy specialising in custom software development, financial technology systems, API integrations, business automation, technical advisory, and ongoing application support.",
  },
  {
    question: "What is PayGrid and who is it built for?",
    answer:
      "PayGrid is Kolekt's pioneer payment collection and financial management application. It helps schools, businesses, and institutions manage digital payments, virtual wallets, invoicing, reconciliation, and settlements from one workspace.",
  },
  {
    question: "Can PayGrid integrate with our existing portal or accounting tools?",
    answer:
      "Yes. PayGrid is engineered with structured payment integrations so institutions can connect student portals, ERPs, and financial reporting workflows without manual reconciliation.",
  },
  {
    question: "How does Kolekt approach custom software engagements?",
    answer:
      "We begin with focused discovery to align on operational bottlenecks, design a clean scalable architecture, deliver iteratively with clear milestones, and remain available for long-term monitoring and support.",
  },
  {
    question: "Which industries do you serve?",
    answer:
      "We work primarily across Education, Financial Services, Retail and Commerce, and Enterprise Organisations—where payment accuracy and reliable software operations matter most.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes. We provide structured application maintenance, performance optimisation, system monitoring, and responsive technical support for both PayGrid deployments and bespoke client software.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-border-subtle bg-surface-white py-20 sm:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Heading + Signature Forest Green Callout Card */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:leading-[1.12]">
                The Questions Behind Every Partnership.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Clear answers for organisations partnering with Kolekt or
                exploring PayGrid.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-brand-green-deep p-6 text-ink-on-dark">
              <div className="flex items-start justify-between">
                <p className="font-display text-sm font-semibold text-ink-on-dark">
                  Still have questions?
                </p>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-on-dark-muted"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-on-dark-muted">
                Speak directly with our consultancy team.
              </p>
              <div className="mt-5">
                <Link
                  href="/contact"
                  className="btn-press inline-flex min-h-10 items-center justify-center rounded-full bg-brand-green-tint px-5 py-2 text-xs font-semibold text-brand-green-deep hover:bg-surface-white"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Hairline Accordion */}
          <div className="divide-y divide-border-subtle border-t border-border-subtle lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-semibold text-ink-primary sm:text-lg">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-warm hover:text-ink-primary">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 max-w-2xl pr-8 text-sm leading-relaxed text-ink-muted">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
