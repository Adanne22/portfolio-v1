"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import type { TocLink } from "@/types/case-studies";

export default function CaseToc({ links }: { links: readonly TocLink[] }) {
  const nav = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(links[0]?.id);
  const highlightId = useId();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const first = sections[0];
    if (!first) return;

    if (window.location.hash && document.scrollingElement?.scrollTop === 0) {
      sections
        .find(({ id }) => `#${id}` === window.location.hash)
        ?.scrollIntoView();
    }

    let frame: number | undefined;

    const update = () => {
      frame = undefined;
      const threshold =
        (parseFloat(getComputedStyle(first).scrollMarginTop) || 0) + 2;
      let current = first.id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top > threshold) break;
        current = section.id;
      }

      const scroller = document.scrollingElement;
      if (
        scroller &&
        scroller.scrollTop > 0 &&
        scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop <= 2
      ) {
        current = sections[sections.length - 1].id;
      }

      setActiveId(current);
    };

    function schedule() {
      frame ??= requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    if (first.parentElement) observer.observe(first.parentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    schedule();

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [links]);

  useEffect(() => {
    const toc = nav.current;
    const link = toc?.querySelector('[aria-current="location"]');
    if (!toc || !link) return;

    const bounds = toc.getBoundingClientRect();
    const active = link.getBoundingClientRect();
    const left =
      active.left < bounds.left
        ? active.left - bounds.left
        : Math.max(0, active.right - bounds.right);
    const top =
      active.top < bounds.top
        ? active.top - bounds.top
        : Math.max(0, active.bottom - bounds.bottom);
    if (left || top) toc.scrollBy({ left, top });
  }, [activeId]);

  return (
    <motion.nav
      ref={nav}
      className="case-toc"
      aria-label="On this page"
      layoutScroll
      data-lenis-prevent
    >
      {links.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === activeId ? "location" : undefined}
        >
          {id === activeId && (
            <motion.span
              aria-hidden="true"
              className="case-toc-highlight"
              layoutId={reducedMotion ? undefined : highlightId}
              transition={{ layout: { duration: 0.24, ease: "easeOut" } }}
            />
          )}
          <span className="case-toc-label font-normal">{label}</span>
        </a>
      ))}
    </motion.nav>
  );
}
