import React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: "green" | "brown";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  accent = "green",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isBrown = accent === "brown";

  return (
    <div
      className={`${
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      } ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-semibold ${
            isBrown ? "text-brand-brown" : "text-brand-green"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:leading-[1.12]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
