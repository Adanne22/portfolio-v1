import rewards from "./kuda-rewards";
import website from "./kuda-website-rebrand";
import type { CaseStudy, CaseStudySlug } from "@/types/case-studies";

// Helpers used by the drafts below. Re-enable when publishing those studies.
/*
import type { CaseImage, CaseSection } from "@/types/case-studies";
import { image } from "./case-image";

function screens(id: string, title: string, text: string, ...images: CaseImage[]): CaseSection {
  return { id, label: title, title, blocks: [
    { kind: "paragraph", text },
    { kind: "figure", layout: "phones", images },
  ] };
}

function artwork(id: string, title: string, text: string, picture: CaseImage, aspect: number): CaseSection {
  return { id, label: title, title, blocks: [
    { kind: "paragraph", text },
    { kind: "figure", layout: "artwork", images: [picture], aspect },
  ] };
}

*/

export const caseStudies = {
  "kuda-rewards": rewards,
  "kuda-website-rebrand": website,
  // Draft case studies awaiting final content.
  /*
  "kuda-year-in-review": {
    company: "Kuda",
    title: "My Year on Kuda",
    summary: "A yearly recap that turns customers’ transactions and spending into a sequence of personalized stories.",
    facts: [["Editions", "2024, 2025, 2026"], ["Surface", "Mobile app"]],
    sections: [
      screens("cover", "Report cover", "The cover introduces the recap and invites customers to swipe into their story.", image("kuda-year-in-review-cover", "My Year on Kuda cover")),
      screens("january", "January story", "The report gives individual months their own spotlight, using large figures and illustrations.", image("kuda-year-in-review-january-spending", "January spending story")),
      screens("comparison", "Year-over-year comparison", "A comparison story shows how spending changed from the previous year.", image("kuda-year-in-review-top-spending-category", "Year-over-year spending comparison")),
    ],
  },
  "kuda-dashboard-search": {
    company: "Kuda",
    title: "Dashboard Search",
    summary: "Search starts from the Kuda dashboard and helps customers find products, shortcuts, banks, and recent transactions.",
    facts: [["Timeline", "2025"], ["Surface", "Mobile app"]],
    sections: [
      screens("dashboard", "Dashboard entry point", "The dashboard puts search alongside the account’s everyday actions.", image("kuda-banking-home-screen", "Kuda dashboard with search in the header")),
      screens("shortcuts", "Search shortcuts", "Before customers type, they can browse suggested actions and products.", image("kuda-dashboard-search-shortcuts", "Search with product and discovery shortcuts")),
      screens("results", "Search results", "Results group matching banks and transactions so customers can scan by type.", image("kuda-send-money-recipient-search", "Grouped search results")),
    ],
  },
  "kuda-scheduled-transfers": {
    company: "Kuda",
    title: "Schedule Transfers",
    summary: "A scheduling flow inside Send Money for customers who want to plan a one-time or recurring transfer.",
    sections: [
      screens("send-money", "Send Money entry point", "Customers can start from Send Money, alongside existing transfer options and recent recipients.", image("kuda-send-money-recipients", "Kuda Send Money and its transfer shortcuts")),
      screens("introduction", "Schedule a transfer", "An introductory screen explains what customers can schedule, followed by the recurring-transfer form.", image("kuda-scheduled-transfers-intro", "Schedule Transfer introduction"), image("kuda-scheduled-transfers-recurring-form-small", "Recurring transfer setup")),
    ],
  },
  "sonar-watch": {
    company: "Sonar Watch",
    title: "Solana Dashboard",
    summary: "A dashboard for exploring the Solana ecosystem and managing activity across decentralized finance tools.",
    sections: [
      artwork("home", "Sonar home", "The home screen introduces the ecosystem and wallet connection.", image("sonar-solana-home-screen", "Sonar Watch Solana home screen"), 4096 / 2652),
      artwork("dex-manager", "Serum DEX Manager", "The DEX manager brings open orders, balances, and account actions into one workspace.", image("sonar-serum-dex-manager", "Sonar Watch Serum DEX manager"), 2742 / 2292),
    ],
  },
  athena: {
    company: "Athena",
    title: "Smart Home",
    summary: "A smart-home app for managing connected devices, monitoring rooms, and setting up scenes.",
    sections: [
      screens("air-conditioner", "Air conditioner controls", "The controls put temperature, mode, and schedules on the same screen.", image("smart-home-air-conditioner-controls", "Athena temperature and air conditioner controls")),
      screens("assistant", "Assistant overview", "The overview brings together connected devices, room status, and activity.", image("smart-home-assistant-overview", "Athena smart-home overview")),
      screens("devices-and-scenes", "Devices and scenes", "Customers can review security cameras and set up a scene for connected devices.", image("smart-home-security-cameras", "Athena security cameras"), image("smart-home-create-scene", "Athena scene creation")),
    ],
  },
  swapbox: {
    company: "Swapbox",
    title: "Mobile App",
    summary: "A mobile design exploration for browsing and discovering films and shows.",
    sections: [
      artwork("app", "App screens", "The visual exploration brings browsing, search, and individual titles together in a dark interface.", image("swapbox-mobile-app-collage", "Swapbox mobile app screen collage"), 2048 / 1687),
    ],
  },
  "find-food": {
    company: "Find Food",
    title: "Restaurant Discovery",
    summary: "A food-delivery app that helps customers browse nearby restaurants and their menus.",
    sections: [
      screens("restaurants", "Restaurant discovery", "Customers can explore nearby restaurants in a list or use the map to browse by location.", image("food-delivery-restaurant-list", "Find Food list of local restaurants"), image("food-delivery-restaurant-map", "Find Food restaurant map")),
      screens("menu", "Restaurant menu", "The restaurant page shows its details, menu categories, and available items.", image("food-delivery-wince-food-menu", "Wince Food menu in Find Food")),
    ],
  },
  serv: {
    company: "Serv",
    title: "Sales Analytics Dashboard",
    summary: "A dashboard for reviewing sales, orders, debts, and top-performing products.",
    sections: [
      artwork("dashboard", "Sales overview", "The overview combines totals, a sales summary chart, and a product table.", image("sales-analytics-dashboard", "Serv sales analytics dashboard"), 3526 / 2283),
    ],
  },
  kippa: {
    company: "Kippa",
    title: "Business Registration Website",
    summary: "A website that explains the business registration process and helps founders start their application.",
    sections: [
      artwork("website", "Registration website", "The pages explain the process, outline eligibility, and offer a point of entry for registration.", image("kippa-website-collage", "Kippa business registration website collage"), 1024 / 803),
    ],
  },
  "axia-africa": {
    company: "Axia Africa",
    title: "Website",
    summary: "A website design that introduces Axia Africa’s tech education programs and helps prospective learners explore their options.",
    sections: [
      artwork("website", "Website screens", "The design puts course discovery, program details, and registration within reach from the main site.", image("axia-africa-website-collage", "Axia Africa education website collage"), 4096 / 3211),
    ],
  },
  */
} satisfies Record<string, CaseStudy>;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return Object.hasOwn(caseStudies, slug)
    ? caseStudies[slug as CaseStudySlug]
    : undefined;
}

export function caseStudyPath(slug: CaseStudySlug) {
  return `/case-studies/${slug}`;
}
