import type { CaseImage } from "@/types/case-studies";

export const image = (
  asset: string,
  alt: string,
  aspect?: number,
): CaseImage => ({ asset, alt, aspect });
