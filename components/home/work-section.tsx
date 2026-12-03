"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import type { ReactNode, ToggleEvent } from "react";

// function WorkIndicator() {
//   return (
//     <span aria-hidden="true" className="work-indicator">
//       <i />
//       <i />
//     </span>
//   );
// }

function keepWorkHeadingInView(event: ToggleEvent<HTMLDetailsElement>) {
  if (!event.currentTarget.open) return;

  const section = event.currentTarget.closest(".selected-work");
  if (!section) return;

  const top = section.getBoundingClientRect().top;
  if (top < 0 || top > window.innerHeight / 2) {
    section.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

export default function WorkSection({
  selected,
  all,
}: {
  selected: ReactNode;
  all: ReactNode;
}) {
  return (
    <section
      id="selected-work"
      className="selected-work"
      aria-labelledby="selected-work-title"
    >
      <div className="work-heading">
        <h2 id="selected-work-title">
          <span className="work-when-collapsed">Selected works</span>
          <span className="work-when-expanded">All work</span>
        </h2>
        {/* <WorkIndicator /> */}
      </div>
      <details className="work-disclosure" onToggle={keepWorkHeadingInView}>
        <summary className="work-summary">
          <span className="pill pill-outline work-toggle">
            <span className="work-when-collapsed">
              See more{" "}
              <ChevronDown aria-hidden="true" size={16} strokeWidth={1.65} />
            </span>
            <span className="work-when-expanded">
              See less{" "}
              <ChevronUp aria-hidden="true" size={16} strokeWidth={1.65} />
            </span>
          </span>
          {/* <span className="work-more work-when-collapsed" aria-hidden="true">
            <WorkIndicator />See all
          </span> */}
        </summary>
        <div className="all-work-grid">{all}</div>
        <p className="all-work-note italic">More good things are coming...</p>
      </details>
      <div className="project-list work-selected">{selected}</div>
    </section>
  );
}
