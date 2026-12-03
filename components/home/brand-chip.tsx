"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function BrandChip({
  children,
  mark,
  kind,
  href,
}: {
  children: ReactNode;
  mark: ReactNode;
  kind: string;
  href?: string;
}) {
  const chip = useRef<HTMLElement>(null);
  const isInView = useInView(chip, { amount: 0.8 });
  const Element = href ? "a" : "span";

  return (
    <Element
      ref={(element: HTMLElement | null) => {
        chip.current = element;
      }}
      className="brand-chip"
      data-mark-settled={isInView}
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noreferrer" : undefined}
    >
      <span className={`brand-mark brand-${kind}`} aria-hidden="true">
        {mark}
      </span>
      <span className="brand-chip-label">{children}</span>
    </Element>
  );
}
