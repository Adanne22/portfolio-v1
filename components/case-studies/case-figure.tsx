import Image from "next/image";
import type { CSSProperties } from "react";
import type { CaseBlock, CaseNote } from "@/types/case-studies";

function Annotation({ note }: { note: CaseNote }) {
  const position = {
    "--note-x": `${note.at[0]}%`,
    "--note-y": `${note.at[1]}%`,
  } as CSSProperties;

  if ("ring" in note) {
    return (
      <span
        className="case-ring"
        style={{ ...position, width: `${note.ring}%` }}
      >
        <span className="sr-only">{note.text}</span>
      </span>
    );
  }

  return (
    <aside
      className="case-note"
      style={position}
      data-side={note.side}
      data-curve={note.curve}
    >
      <span>{note.text}</span>
      <svg viewBox="0 0 74 54" aria-hidden="true" fill="none">
        <path
          d="M3 3c9 19 34 38 66 44m-17-14 17 14-19 3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </aside>
  );
}

export function CaseFigure({
  block,
  slug,
  frame,
  hero = false,
}: {
  block: Extract<CaseBlock, { kind: "figure" }>;
  slug: string;
  frame?: string;
  hero?: boolean;
}) {
  const base = `/images/case-studies/${slug}`;
  const paired = block.layout === "website-devices" && Boolean(block.mobile);

  return (
    <figure className={`case-figure${hero ? " case-hero" : ""}`}>
      <div className="case-figure-wrap">
        <div
          className={`case-art case-art-${block.layout}${paired ? " case-website-paired" : ""}`}
          data-count={"images" in block ? block.images.length : undefined}
          style={block.aspect ? { aspectRatio: block.aspect } : undefined}
        >
          {block.layout === "website-devices" ? (
            <>
              <WebsiteDevice
                base={base}
                kind="display"
                image={block.desktop}
                frame={
                  paired
                    ? "mockup-studio-display-frame"
                    : "studio-display-front"
                }
                sizes={
                  hero
                    ? "(max-width: 640px) 60vw, 664px"
                    : "(max-width: 750px) 82vw, 620px"
                }
              />
              {block.mobile && (
                <WebsiteDevice
                  base={base}
                  kind="phone"
                  image={block.mobile}
                  frame="mockup-iphone-16-pro-angled-frame"
                  sizes="(max-width: 750px) 22vw, 180px"
                />
              )}
            </>
          ) : (
            block.images.map(({ asset, alt, aspect }) => (
              <div
                key={asset}
                className={
                  frame && block.layout === "phones"
                    ? "case-image has-device-frame"
                    : "case-image"
                }
                style={aspect ? { aspectRatio: aspect } : undefined}
              >
                {frame && block.layout === "phones" && (
                  <Image
                    src={`${base}/${frame}.webp`}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 28vw, 238px"
                  />
                )}
                <div className="case-image-content">
                  <Image
                    src={`${base}/${asset}.webp`}
                    alt={alt}
                    fill
                    sizes={
                      block.layout === "phones"
                        ? "(max-width: 640px) 40vw, 238px"
                        : "(max-width: 750px) 88vw, 672px"
                    }
                  />
                </div>
              </div>
            ))
          )}
          {block.notes
            ?.filter((note) => "ring" in note)
            .map((note) => (
              <Annotation key={note.text} note={note} />
            ))}
        </div>
        {block.notes
          ?.filter((note) => "side" in note)
          .map((note) => (
            <Annotation key={note.text} note={note} />
          ))}
      </div>
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  );
}

function WebsiteDevice({
  base,
  frame,
  image,
  kind,
  sizes,
}: {
  base: string;
  frame: string;
  image: { asset: string; alt: string };
  kind: "display" | "phone";
  sizes: string;
}) {
  return (
    <div className={`case-website-device case-website-${kind}`}>
      <Image src={`${base}/${frame}.webp`} alt="" fill sizes={sizes} />
      <div className="case-website-screen">
        <Image
          src={`${base}/${image.asset}.webp`}
          alt={image.alt}
          fill
          sizes={sizes}
        />
      </div>
    </div>
  );
}
