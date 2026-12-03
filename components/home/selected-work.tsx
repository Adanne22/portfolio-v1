import { caseStudyPath } from "@/app/case-studies/catalog";
import { Asset, PhoneMockup } from "@/components/media/portfolio-media";
import type { ProjectScreen } from "@/types/home";
import { ProjectCard } from "./project-card";

const rewards: ProjectScreen[] = [
  { asset: "kuda-rewards-plus", alt: "Kuda Plus rewards" },
  {
    asset: "kuda-rewards-premium",
    alt: "Kuda Premium rewards and coin balance",
  },
  { asset: "kuda-rewards-platinum", alt: "Kuda Platinum benefits" },
];
const yearInReview: ProjectScreen[] = [
  { asset: "kuda-year-in-review-cover", alt: "My Year on Kuda cover" },
  {
    asset: "kuda-year-in-review-january-spending",
    alt: "January spending story",
  },
  {
    asset: "kuda-year-in-review-top-spending-category",
    alt: "Year-over-year spending story",
  },
];
const dashboardSearch: ProjectScreen[] = [
  {
    asset: "kuda-banking-home-screen",
    alt: "Kuda dashboard with search at the top",
  },
  {
    asset: "kuda-dashboard-search-shortcuts",
    alt: "Kuda dashboard search with product shortcuts",
  },
  {
    asset: "kuda-send-money-recipient-search",
    alt: "Search results for banks and recipients",
  },
];

function PhoneStrip({
  screens,
  delay,
}: {
  screens: ProjectScreen[];
  delay: number;
}) {
  return (
    <div className="phone-strip">
      {screens.map(({ asset, alt }) => (
        <PhoneMockup
          key={asset}
          asset={asset}
          alt={alt}
          sizes="(max-width: 640px) 27vw, 238px"
          grainDelay={delay}
        />
      ))}
    </div>
  );
}

function WebsiteMockups({ delay }: { delay: number }) {
  return (
    <div className="website-mockups">
      <div className="website-phone" data-grain-mockup>
        <Asset
          asset="mockup-iphone-16-pro-angled-frame"
          sizes="(max-width: 640px) 17vw, 177px"
        />
        <div className="website-phone-screen">
          <Asset
            asset="kuda-website-rebrand-mobile-business"
            alt="Kuda’s business site on mobile"
            sizes="(max-width: 640px) 15vw, 158px"
            grainDelay={delay}
          />
        </div>
      </div>
      <div className="website-display" data-grain-mockup>
        <Asset
          asset="mockup-studio-display-frame"
          sizes="(max-width: 640px) 62vw, 664px"
        />
        <div className="website-display-screen">
          <Asset
            asset="kuda-website-rebrand-desktop"
            alt="Kuda’s redesigned homepage on desktop"
            sizes="(max-width: 640px) 58vw, 626px"
            grainDelay={delay}
          />
        </div>
      </div>
    </div>
  );
}

export function SelectedWork() {
  return (
    <>
      <ProjectCard
        title="Premium & Platinum rewards program"
        dates="2024 - 2026"
        href={caseStudyPath("kuda-rewards")}
      >
        <PhoneStrip screens={rewards} delay={0} />
      </ProjectCard>
      <ProjectCard
        title="Website Rebrand"
        dates="2026"
        href={caseStudyPath("kuda-website-rebrand")}
      >
        <WebsiteMockups delay={0.06} />
      </ProjectCard>
      <ProjectCard
        title="My year on kuda report"
        dates="2026, 2025, 2024"
        // href={caseStudyPath("kuda-year-in-review")}
      >
        <PhoneStrip screens={yearInReview} delay={0.12} />
      </ProjectCard>
      <ProjectCard
        title="Dashboard search"
        dates="2025"
        // href={caseStudyPath("kuda-dashboard-search")}
      >
        <PhoneStrip screens={dashboardSearch} delay={0.18} />
      </ProjectCard>
    </>
  );
}
