"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

export function WordFillScroll({
  wordCount,
  children,
}: {
  wordCount: number;
  children: ReactNode;
}) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 85%", "end 35%"],
  });
  const wordsFilled = useTransform(scrollYProgress, [0, 1], [0, wordCount]);

  return (
    <motion.div
      ref={target}
      style={{ "--words-filled": wordsFilled } as MotionStyle}
    >
      {children}
    </motion.div>
  );
}
