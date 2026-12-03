"use client";

import { useInView } from "framer-motion";
import { type ReactNode, useRef } from "react";

export function PersonalPhotos({ children }: { children: ReactNode }) {
  const photos = useRef<HTMLUListElement>(null);
  const isInView = useInView(photos, { once: true, amount: 0.3 });

  return (
    <ul ref={photos} className="personal-photos" data-spread={isInView}>
      {children}
    </ul>
  );
}
