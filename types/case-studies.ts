export type CaseImage = { asset: string; alt: string; aspect?: number };
type Point = readonly [x: number, y: number];

export type CaseNote =
  | { text: string; side: "left" | "right"; at: Point; curve: "up" | "down" }
  | { text: string; at: Point; ring: number };

type CaseFigure = {
  kind: "figure";
  aspect?: number;
  caption?: string;
  notes?: readonly CaseNote[];
} & (
  | {
      layout: "phones" | "badges" | "artwork" | "offering" | "design-board";
      images: readonly CaseImage[];
    }
  | { layout: "website-devices"; desktop: CaseImage; mobile?: CaseImage }
);

export type CaseInline = string | { label: string; href: string };

export type CaseBlock =
  | { kind: "paragraph"; text: string | readonly CaseInline[] }
  | { kind: "heading"; text: string }
  | { kind: "list"; items: readonly string[]; ordered?: boolean }
  | CaseFigure;

export type CaseSection = {
  id: string;
  label: string;
  title?: string;
  blocks: readonly CaseBlock[];
};

export type CaseStudy = {
  title: string;
  company: string;
  summary: string;
  facts?: readonly (readonly [label: string, value: string])[];
  hero?: CaseFigure;
  phoneFrame?: string;
  sections: readonly CaseSection[];
};

export type TocLink = Pick<CaseSection, "id" | "label">;

export type CaseStudySlug =
  keyof typeof import("@/app/case-studies/catalog").caseStudies;
