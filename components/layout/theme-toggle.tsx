"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      className="theme-toggle"
      aria-label="Switch color theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
    >
      <span className="theme-thumb">
        <Sun
          className="theme-sun"
          aria-hidden="true"
          size={20}
          strokeWidth={1.35}
        />
        <Moon
          className="theme-moon"
          aria-hidden="true"
          size={19}
          strokeWidth={1.5}
        />
      </span>
    </motion.button>
  );
}
