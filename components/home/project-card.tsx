import { BookOpen, Eye } from "lucide-react";
import type { ProjectCardProps } from "@/types/home";
import { ProjectLink } from "./project-link";

export function ProjectCard({
  company = "Kuda",
  title,
  dates,
  href,
  tile,
  children,
}: ProjectCardProps) {
  const TileIcon = tile?.kind === "visual" ? Eye : BookOpen;

  return (
    <article
      className={tile ? "project-card work-tile" : "project-card"}
      data-surface={tile?.surface}
      data-grain-trigger
    >
      <div className="project-preview" aria-hidden="true">
        {children}
      </div>
      <div className="project-caption">
        {tile ? (
          <h3 className="work-tile-title">
            <TileIcon aria-hidden="true" size={18} strokeWidth={1.4} />
            {tile.label}
          </h3>
        ) : (
          <>
            <h3 className="project-company">{company}</h3>
            <p className="project-subtitle">
              <span>{title}</span>
              {dates && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{dates}</span>
                </>
              )}
            </p>
          </>
        )}
      </div>
      {href && (
        <ProjectLink href={href} label={`View ${company} project: ${title}`} />
      )}
    </article>
  );
}
