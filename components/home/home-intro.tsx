import { ArrowUpRight } from "lucide-react";
import { ReachOut } from "./reach-out";

export function HomeIntro({
  contact,
  resume,
}: {
  contact: string;
  resume: string;
}) {
  return (
    <section className="home-intro home-narrow" aria-label="Introduction">
      <p className="font-geist font-light">
        Senior Product Designer with 5+ years in consumer mobile and web app,
        designing lovable, data-driven experiences across fintech, health-tech,
        SaaS and complex products systems.
      </p>

      <div className="intro-actions">
        <ReachOut href={contact} />
        <a
          className="pill pill-secondary hero-cv"
          href={resume}
          target="_blank"
          rel="noreferrer"
        >
          <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
          My Cv
        </a>
      </div>
    </section>
  );
}
