import { caseStudyPath } from "@/app/case-studies/catalog";
import { Asset, PhoneMockup } from "@/components/media/portfolio-media";
import type { ExpandedWorkTile } from "@/types/home";
import { ProjectCard } from "./project-card";

const phoneSizes = "(max-width: 640px) 25vw, 166px";
const tileSizes = "(max-width: 640px) 46vw, 340px";

function phone(
  asset: string,
  alt: string,
  device: "iphone" | "athena" = "iphone",
) {
  return function renderPhone(delay: number) {
    return (
      <PhoneMockup
        asset={asset}
        alt={alt}
        sizes={phoneSizes}
        grainDelay={delay}
        frame={
          device === "athena"
            ? "mockup-iphone-14-pro-deep-purple-frame"
            : undefined
        }
        className={
          device === "athena" ? "work-phone work-phone-athena" : "work-phone"
        }
      />
    );
  };
}

function DevicePreview({
  kind,
  frame,
  screen,
  alt,
  accessory,
  delay,
}: {
  kind: "display" | "laptop" | "sonar" | "sonar-dex" | "serv";
  frame: string;
  screen: string;
  alt: string;
  accessory?: string;
  delay: number;
}) {
  return (
    <div className={`work-device work-device-${kind}`} data-grain-mockup>
      <Asset asset={frame} sizes={tileSizes} />
      <div className="work-device-screen">
        <Asset asset={screen} alt={alt} sizes={tileSizes} grainDelay={delay} />
      </div>
      {accessory && (
        <div className="work-device-accessory">
          <Asset asset={accessory} sizes={tileSizes} />
        </div>
      )}
    </div>
  );
}

const work: ExpandedWorkTile[] = [
  {
    key: "kuda-premium",
    href: caseStudyPath("kuda-rewards"),
    title: "Premium rewards",
    tile: { label: "Kuda · Premium" },
    preview: phone(
      "kuda-rewards-premium",
      "Kuda Premium rewards and coin balance",
    ),
  },
  {
    key: "kuda-website-display",
    href: caseStudyPath("kuda-website-rebrand"),
    title: "Website rebrand on desktop",
    tile: { label: "Kuda · Website" },
    preview: (delay) => (
      <DevicePreview
        delay={delay}
        kind="display"
        frame="mockup-studio-display-frame"
        screen="kuda-website-rebrand-desktop"
        alt="Kuda’s redesigned homepage on a Studio Display"
        accessory="mockup-studio-display-shadow"
      />
    ),
  },
  {
    key: "kuda-year-cover",
    // href: caseStudyPath("kuda-year-in-review"),
    title: "My Year on Kuda cover",
    tile: { label: "Kuda · MYOK Report" },
    preview: phone("kuda-year-in-review-cover", "My Year on Kuda report cover"),
  },
  {
    key: "sonar-home",
    // href: caseStudyPath("sonar-watch"),
    company: "Sonar watch",
    title: "Solana home screen",
    tile: { label: "Sonar watch", kind: "visual", surface: "sonar" },
    preview: (delay) => (
      <DevicePreview
        delay={delay}
        kind="sonar"
        frame="mockup-galaxy-tab-s8-ultra-frame"
        screen="sonar-solana-home-screen"
        alt="Sonar Watch Solana home screen"
        accessory="mockup-galaxy-s-pen"
      />
    ),
  },
  {
    key: "athena-air-conditioner",
    // href: caseStudyPath("athena"),
    company: "Athena",
    title: "Air conditioner controls",
    tile: { label: "Athena" },
    preview: phone(
      "smart-home-air-conditioner-controls",
      "Athena air conditioner controls",
      "athena",
    ),
  },
  {
    key: "kuda-schedule-recipients",
    // href: caseStudyPath("kuda-scheduled-transfers"),
    title: "Schedule transfers and recipients",
    tile: { label: "Kuda · Schedule transfers" },
    preview: phone(
      "kuda-send-money-recipients",
      "Kuda Send Money screen with transfer shortcuts and recent recipients",
    ),
  },
  {
    key: "kuda-platinum",
    href: caseStudyPath("kuda-rewards"),
    title: "Platinum rewards",
    tile: { label: "Kuda · Platinum" },
    preview: phone(
      "kuda-rewards-platinum",
      "Kuda Platinum rewards and benefits",
    ),
  },
  {
    key: "kuda-website-laptop",
    href: caseStudyPath("kuda-website-rebrand"),
    title: "Website rebrand on laptop",
    tile: { label: "Kuda · Website" },
    preview: (delay) => (
      <DevicePreview
        delay={delay}
        kind="laptop"
        frame="mockup-macbook-pro-14-frame"
        screen="kuda-website-rebrand-laptop-spend"
        alt="Kuda’s redesigned Spend page on a MacBook Pro"
      />
    ),
  },
  {
    key: "kuda-year-january",
    // href: caseStudyPath("kuda-year-in-review"),
    title: "My Year on Kuda January story",
    tile: { label: "Kuda · MYOK Report" },
    preview: phone(
      "kuda-year-in-review-january-spending",
      "My Year on Kuda January spending story",
    ),
  },
  {
    key: "kuda-search-shortcuts",
    // href: caseStudyPath("kuda-dashboard-search"),
    title: "Dashboard search shortcuts",
    tile: { label: "Kuda · Search" },
    preview: phone(
      "kuda-dashboard-search-shortcuts",
      "Kuda dashboard search with product shortcuts",
    ),
  },
  {
    key: "swapbox",
    // href: caseStudyPath("swapbox"),
    company: "Swapbox",
    title: "Mobile app",
    tile: { label: "Swapbox", kind: "visual", surface: "swapbox" },
    preview: (delay) => (
      <Asset
        grainDelay={delay}
        asset="swapbox-mobile-app-collage"
        alt="Swapbox mobile app screens"
        sizes={tileSizes}
      />
    ),
  },
  {
    key: "athena-assistant",
    // href: caseStudyPath("athena"),
    company: "Athena",
    title: "Assistant overview",
    tile: { label: "Athena" },
    preview: phone(
      "smart-home-assistant-overview",
      "Athena smart home assistant overview",
      "athena",
    ),
  },
  {
    key: "kuda-schedule-intro",
    // href: caseStudyPath("kuda-scheduled-transfers"),
    title: "Schedule transfers introduction",
    tile: { label: "Kuda · Schedule transfers" },
    preview: phone(
      "kuda-scheduled-transfers-intro",
      "Kuda Schedule Transfer introduction",
    ),
  },
  {
    key: "find-food-restaurants",
    // href: caseStudyPath("find-food"),
    company: "Find Food",
    title: "Restaurant list",
    tile: { label: "Find Food" },
    preview: phone(
      "food-delivery-restaurant-list",
      "Find Food restaurant list",
    ),
  },
  {
    key: "serv",
    // href: caseStudyPath("serv"),
    company: "Serv",
    title: "Sales analytics dashboard",
    tile: { label: "Serv", kind: "visual", surface: "serv" },
    preview: (delay) => (
      <DevicePreview
        delay={delay}
        kind="serv"
        frame="mockup-ipad-mini-frame"
        screen="sales-analytics-dashboard"
        alt="Serv’s sales analytics dashboard on an iPad Mini"
        accessory="mockup-silver-stylus"
      />
    ),
  },
  {
    key: "sonar-dex",
    // href: caseStudyPath("sonar-watch"),
    company: "Sonar watch",
    title: "Serum DEX manager",
    tile: { label: "Sonar watch", kind: "visual", surface: "sonar-dex" },
    preview: (delay) => (
      <DevicePreview
        delay={delay}
        kind="sonar-dex"
        frame="mockup-ipad-angled-frame"
        screen="sonar-serum-dex-manager"
        alt="Sonar Watch Serum DEX manager"
      />
    ),
  },
  {
    key: "kuda-search-dashboard",
    // href: caseStudyPath("kuda-dashboard-search"),
    title: "Dashboard with search",
    tile: { label: "Kuda · Search" },
    preview: phone(
      "kuda-banking-home-screen",
      "Kuda dashboard with search at the top",
    ),
  },
  {
    key: "kippa",
    // href: caseStudyPath("kippa"),
    company: "Kippa",
    title: "Business registration website",
    tile: { label: "Kippa", kind: "visual", surface: "kippa" },
    preview: (delay) => (
      <Asset
        grainDelay={delay}
        asset="kippa-website-collage"
        alt="Kippa business registration website screens"
        sizes={tileSizes}
      />
    ),
  },
  {
    key: "find-food-menu",
    // href: caseStudyPath("find-food"),
    company: "Find Food",
    title: "Wince Food menu",
    tile: { label: "Find Food" },
    preview: phone(
      "food-delivery-wince-food-menu",
      "Wince Food restaurant menu in Find Food",
    ),
  },
  {
    key: "axia",
    // href: caseStudyPath("axia-africa"),
    company: "Axia Africa",
    title: "Website",
    tile: { label: "Axia Africa", kind: "visual", surface: "axia" },
    preview: (delay) => (
      <Asset
        grainDelay={delay}
        asset="axia-africa-website-collage"
        alt="Axia Africa website screens"
        sizes={tileSizes}
      />
    ),
  },
  {
    key: "kuda-year-spending",
    // href: caseStudyPath("kuda-year-in-review"),
    title: "My Year on Kuda spending comparison",
    tile: { label: "Kuda · MYOK Report" },
    preview: phone(
      "kuda-year-in-review-top-spending-category",
      "My Year on Kuda year-over-year spending comparison",
    ),
  },
];

export default function ExpandedWork() {
  return work.map(({ key, preview, ...card }, index) => (
    <ProjectCard key={key} {...card}>
      {preview((index % 3) * 0.06)}
    </ProjectCard>
  ));
}
