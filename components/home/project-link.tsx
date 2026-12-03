"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { PointerEvent } from "react";

function trackPointer(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse") return;

  const link = event.currentTarget;
  const card = link.parentElement;
  if (!card) return;

  const bounds = card.getBoundingClientRect();
  link.style.setProperty(
    "--view-x",
    `${event.clientX - bounds.left - card.clientLeft}px`,
  );
  link.style.setProperty(
    "--view-y",
    `${event.clientY - bounds.top - card.clientTop}px`,
  );
  link.setAttribute("data-view-cursor", "");
}

function clearPointer(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.removeAttribute("data-view-cursor");
}

export function ProjectLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      className="project-open"
      href={href}
      aria-label={label}
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
      onPointerLeave={clearPointer}
      onPointerCancel={clearPointer}
    >
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.5} />
      <span className="project-view-label" aria-hidden="true">
        View
      </span>
    </Link>
  );
}
