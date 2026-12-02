import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import {
  ENGINEERING_TEAM,
  LEADERSHIP_TEAM,
  PRODUCT_TEAM,
  type TeamMember,
} from "@/data/team";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";


export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the team behind Kolekt Systems Limited.",
};

function TeamCard({ member }: { member: TeamMember }) {
  const avatarBg =
    member.accent === "charcoal"
      ? "bg-brand-charcoal text-ink-on-dark"
      : member.accent === "brown"
        ? "bg-brand-brown text-ink-on-dark"
        : "bg-brand-green text-ink-on-dark";

  return (
    <article className="rounded-2xl border border-border-subtle bg-surface-white p-6">
      <div className="flex items-center gap-4">
        {member.photo ? (
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-surface-warm">
            <Image
              src={member.photo}
              alt={`${member.name} — ${member.role}`}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold tracking-wide ${avatarBg}`}
          >
            {member.initials}
          </div>
        )}

        <div>
          <h3 className="font-display text-base font-bold text-ink-primary">
            {member.role}
          </h3>
          <p className="mt-0.5 text-sm text-ink-muted">{member.name}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-muted">
        {member.focus}
      </p>
    </article>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="The people behind Kolekt Systems Limited."
        description="Executive leadership, product management, and software engineering working as one focused team."
        breadcrumb="Team"
      />


      {/* Leadership (CEO & CTO) */}
      <section className="border-b border-border-subtle bg-surface-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Leadership" title="CEO & CTO." />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LEADERSHIP_TEAM.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Product Management */}
      <section className="border-b border-border-subtle bg-surface-warm py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Product"
            title="Product Management."
            accent="brown"
          />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCT_TEAM.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Engineering */}
      <section className="border-b border-border-subtle bg-surface-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Engineering" title="Engineers." />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_TEAM.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
