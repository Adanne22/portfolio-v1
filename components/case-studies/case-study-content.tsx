import Link from "next/link";
import { X } from "lucide-react";
import { Fragment } from "react";
import type { CaseBlock, CaseStudy } from "@/types/case-studies";
import { CaseFigure } from "./case-figure";
import CaseToc from "./case-toc";

function Content({
  block,
  slug,
  frame,
}: {
  block: CaseBlock;
  slug: string;
  frame?: string;
}) {
  switch (block.kind) {
    case "paragraph":
      return (
        <p className="font-geist font-light text-secondary">
          {typeof block.text === "string"
            ? block.text
            : block.text.map((part, index) => (
                <Fragment key={index}>
                  {typeof part === "string" ? (
                    part
                  ) : (
                    <Link href={part.href}>{part.label}</Link>
                  )}
                </Fragment>
              ))}
        </p>
      );
    case "heading":
      return <h3>{block.text}</h3>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      );
    }
    case "figure":
      return <CaseFigure block={block} slug={slug} frame={frame} />;
  }
}

export function CaseStudyContent({
  study,
  slug,
}: {
  study: CaseStudy;
  slug: string;
}) {
  return (
    <>
      <header className="case-heading">
        <div>
          <h1>{study.title}</h1>
          <p>{study.company}</p>
        </div>
        <Link
          className="case-close"
          href="/#selected-work"
          aria-label="Close case study and return to work"
        >
          <X aria-hidden="true" size={21} strokeWidth={1.45} />
        </Link>
      </header>

      <div className="case-introduction">
        <p>{study.summary}</p>
        {study.facts && (
          <dl className="case-facts">
            {study.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {study.hero && (
        <CaseFigure
          block={study.hero}
          slug={slug}
          frame={study.phoneFrame}
          hero
        />
      )}

      <div className="case-layout">
        <CaseToc
          key={slug}
          links={study.sections.map(({ id, label }) => ({ id, label }))}
        />
        <article className="case-content" aria-label={study.title}>
          {study.sections.map(({ id, label, title, blocks }) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`}>
              <h2
                id={`${id}-heading`}
                className={title ? undefined : "sr-only"}
              >
                {title ?? label}
              </h2>


              
              {blocks.map((block, index) => (
                <Content
                  key={index}
                  block={block}
                  slug={slug}
                  frame={study.phoneFrame}
                />
              ))}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
