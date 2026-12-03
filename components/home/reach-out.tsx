"use client";

import { motion, useReducedMotion } from "framer-motion";

const envelopeStrokes = [
  {
    idle: { d: "M 6 12 L 18 12 L 18 12 L 6 12 L 6 12 Z" },
    active: { d: "M 3 6 L 21 6 L 21 18 L 3 18 L 3 6 Z" },
  },
  {
    idle: { d: "M 12 6 L 12 12 L 12 18" },
    active: { d: "M 3 7 L 12 13 L 21 7" },
  },
];

export function ReachOut({ href }: { href: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      className="pill pill-primary"
      href={href}
      initial={false}
      animate="idle"
      whileHover="active"
      whileFocus="active"
    >
      <svg
        aria-hidden="true"
        width={18}
        height={18}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {envelopeStrokes.map((stroke) => (
          <motion.path
            key={stroke.idle.d}
            variants={stroke}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
      Reach Out
    </motion.a>
  );
}
