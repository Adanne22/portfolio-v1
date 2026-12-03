"use client";

import { Pause, Play } from "lucide-react";
import { type ReactNode, useState } from "react";

export function ProjectGallery({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="project-gallery" data-paused={paused}>
      <div className="project-gallery-viewport">
        <div className="project-gallery-track">
          <div className="project-gallery-group">{children}</div>
          <div
            className="project-gallery-group project-gallery-repeat"
            aria-hidden="true"
            inert
          >
            {children}
          </div>
        </div>
      </div>
      
      {/* <button
        type="button"
        className="pill pill-outline project-gallery-toggle"
        aria-label={paused ? "Play project marquee" : "Pause project marquee"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? (
          <Play aria-hidden="true" size={16} />
        ) : (
          <Pause aria-hidden="true" size={16} />
        )}
      </button> */}
    </div>
  );
}
