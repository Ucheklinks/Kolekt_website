import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ArrowUpRight, Clock, Info, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_DETAILS, SOCIAL_LINKS } from "@/data/site";
import { FLAGSHIP_PRODUCT } from "@/data/products";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Kolekt Systems Limited to discuss IT consultancy, software development, or PayGrid.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Start a Conversation."
        description="Share your project, consultancy need, or PayGrid inquiry."
        breadcrumb="Contact"
      />

      <section className="bg-surface-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-border-subtle bg-surface-white p-8 text-sm text-ink-muted">
                    Loading form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border-subtle bg-surface-warm p-7">
                <h2 className="font-display text-lg font-bold text-ink-primary">
                  Direct Contact
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-ink-muted">
                        {CONTACT_DETAILS.email.label}
                      </dt>
                      <dd className="font-medium text-ink-primary">
                        {CONTACT_DETAILS.email.href ? (
                          <a
                            href={CONTACT_DETAILS.email.href}
                            className="transition-colors hover:text-brand-green"
                          >
                            {CONTACT_DETAILS.email.value}
                          </a>
                        ) : (
                          CONTACT_DETAILS.email.value
                        )}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-brown"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-ink-muted">
                        {CONTACT_DETAILS.phone.label}
                      </dt>
                      <dd className="font-medium text-ink-primary">
                        {CONTACT_DETAILS.phone.href ? (
                          <a
                            href={CONTACT_DETAILS.phone.href}
                            className="transition-colors hover:text-brand-green"
                          >
                            {CONTACT_DETAILS.phone.value}
                          </a>
                        ) : (
                          CONTACT_DETAILS.phone.value
                        )}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-ink-muted">
                        {CONTACT_DETAILS.office.label}
                      </dt>
                      <dd className="font-medium text-ink-primary">
                        {CONTACT_DETAILS.office.value}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-brown"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-ink-muted">
                        {CONTACT_DETAILS.hours.label}
                      </dt>
                      <dd className="font-medium text-ink-primary">
                        {CONTACT_DETAILS.hours.value}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5">
                  {SOCIAL_LINKS.map((social) => (
                    <span
                      key={social.name}
                      title={social.handle}
                      className="rounded-md border border-border-subtle bg-surface-white px-2.5 py-1 text-xs font-medium text-ink-muted"
                    >
                      {social.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
