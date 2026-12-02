import React from "react";
import Image from "next/image";

interface KolektLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

/**
 * Official Kolekt logo component.
 * - `dark` (for light white headers): renders the official company logo.
 * - `light` (for dark Charcoal footer): renders a crisp white emblem & wordmark.
 */
export function KolektLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: KolektLogoProps) {
  if (variant === "dark") {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <Image
          src="/images/kolekt-logo.png"
          alt="Kolekt Systems Limited"
          width={168}
          height={58}
          priority
          className="h-10 w-auto object-contain sm:h-11"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-white p-1.5">
        <svg
          width="24"
          height="24"
          viewBox="0 0 56 58"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="4"
            width="14"
            height="14"
            rx="1.5"
            fill="var(--color-brand-brown)"
          />
          <rect
            x="4"
            y="25"
            width="14"
            height="27"
            rx="1.5"
            fill="var(--color-brand-green)"
          />
          <rect
            x="36"
            y="4"
            width="14"
            height="14"
            rx="1.5"
            fill="var(--color-brand-green)"
          />
          <rect
            x="36"
            y="38"
            width="14"
            height="14"
            rx="1.5"
            fill="var(--color-brand-green)"
          />
          <path
            d="M15 29L39 12"
            stroke="var(--color-brand-green)"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M15 31L39 45"
            stroke="var(--color-brand-green)"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-[0.06em] text-ink-on-dark">
          KOLEKT
        </span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.28em] text-ink-on-dark-muted">
          SYSTEMS LIMITED
        </span>
        {showTagline && (
          <span className="mt-2 text-xs font-normal text-ink-on-dark-muted">
            Technology That Moves Business.
          </span>
        )}
      </span>
    </span>
  );
}

interface PayGridLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export function PayGridLogo({
  variant = "dark",
  size = "md",
}: PayGridLogoProps) {
  const isLight = variant === "light";
  const iconSize = size === "lg" ? 40 : size === "sm" ? 28 : 34;
  const textClass =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-xl";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="48"
          height="48"
          rx="10"
          fill="var(--color-brand-green)"
        />
        <rect
          x="11"
          y="11"
          width="11"
          height="11"
          rx="2"
          fill="var(--color-brand-brown)"
        />
        <rect
          x="26"
          y="11"
          width="11"
          height="11"
          rx="2"
          fill="var(--color-surface-white)"
        />
        <rect
          x="11"
          y="26"
          width="11"
          height="11"
          rx="2"
          fill="var(--color-surface-white)"
          fillOpacity="0.82"
        />
        <path
          d="M26 31.5H37M31.5 26V37"
          stroke="var(--color-surface-white)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${textClass} ${
            isLight ? "text-ink-on-dark" : "text-ink-primary"
          }`}
        >
          PayGrid
        </span>
        <span
          className={`mt-0.5 text-xs font-medium ${
            isLight ? "text-ink-on-dark-muted" : "text-ink-muted"
          }`}
        >
          by Kolekt
        </span>
      </span>
    </span>
  );
}
