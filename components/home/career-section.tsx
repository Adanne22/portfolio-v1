import type { ReactNode } from "react";
import { Asset } from "@/components/media/portfolio-media";

function BrandChip({ children, mark, kind }: { children: ReactNode; mark: ReactNode; kind: string }) {
  return (
    <span className="brand-chip">
      <span className={`brand-mark brand-${kind}`} aria-hidden="true">{mark}</span>
      {children}
    </span>
  );
}

export function CareerSection() {
  return (
    <section className="career-section home-copy" aria-label="Design career">
      <div className="career-portrait">
        <Asset asset="about-pink-top-close-up" alt="Princess Karen Cummings" sizes="176px" />
      </div>


      <p className="font-geist font-light">
        Heyy! so about my career, i&apos;m currently working at{" "}
        <BrandChip kind="kuda" mark="K">Kuda</BrandChip>{" "}
        a global fintech bank, as a senior product designer. For the past 4 years while in the growth
        team i&apos;ve built the reward program from 0-1; plus, premium and platinum tiers, optimizing
        the send money flow, redesigning the Kuda app and website, and building &apos;my year on Kuda&apos; yearly reports.
      </p>

      
      <p className="font-geist font-light">
        My previous work experiences was at{" "}
        <BrandChip kind="dro" mark={<Asset asset="dro-health-wordmark" sizes="80px" />}>DRO Health</BrandChip>{" "}
        as a Product designer for mobile &amp; web app for the patients and doctors portal.
        Founding product designer at <BrandChip kind="axia" mark="A">Axia africa</BrandChip>, heading
        the design and development team to launch, and a Web designer at{" "}
        <BrandChip kind="kippa" mark={<Asset asset="kuda-brand-mark" sizes="24px" />}>Kippa</BrandChip>{" "}
        for their B2B platforms.
      </p>
    </section>
  );
}
