"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HeroEnterProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Single purposeful entrance used exclusively for above-the-fold hero elements.
 */
export function HeroEnter({
  children,
  className = "",
  delay = 0,
}: HeroEnterProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Restraint-first layout wrappers kept exported for backwards compatibility
 * across pages without causing generic fade-on-every-card scroll animations.
 */
export function FadeIn({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function StaggerContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
