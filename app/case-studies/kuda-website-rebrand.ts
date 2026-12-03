import type {
  CaseBlock,
  CaseImage,
  CaseInline,
  CaseStudy,
} from "@/types/case-studies";
import { image } from "./case-image";

const paragraph = (text: string | readonly CaseInline[]): CaseBlock => ({
  kind: "paragraph",
  text,
});
const list = (items: string[]): CaseBlock => ({ kind: "list", items });
const phones = (...images: CaseImage[]): CaseBlock => ({
  kind: "figure",
  layout: "phones",
  images,
});
const devices = (
  desktop: CaseImage,
  mobile?: CaseImage,
): Extract<CaseBlock, { kind: "figure" }> => ({
  kind: "figure",
  layout: "website-devices",
  desktop,
  mobile,
});

const website: CaseStudy = {
  company: "Kuda",
  title: "Website Rebrand",
  summary:
    "As lead designer, I brought Kuda’s More Life rebrand to its personal and business websites. I designed a mobile-first journey that shows what the bank offers and gives visitors a clear path to download the app.",
  facts: [
    ["Timeline", "2026"],
    ["Role", "Lead Designer"],
    ["Scope", "Concept Direction, UI/UX, Web design system, Business Site"],
    ["Product", "Website"],
    ["Surfaces", "Web, Mobile first design"],
  ],
  phoneFrame: "mockup-iphone-16-pro-front-frame",
  hero: devices(
    image(
      "kuda-website-rebrand-desktop",
      "Kuda’s More Life homepage on a desktop display",
    ),
    image(
      "kuda-website-rebrand-mobile-business",
      "Kuda Business homepage on mobile",
    ),
  ),
  sections: [
    {
      id: "intro",
      label: "Intro",
      blocks: [
        paragraph([
          { label: "Kuda", href: "https://www.kuda.com/" },
          " is a CBN-licensed digital bank with deposits insured by the NDIC. It had grown past 8 million customers, but its website had been built for a smaller, earlier version of the company. Kuda was also moving to a new brand identity, called More Life, created with the branding agency Barkas.",
        ]),
        paragraph(
          "A rebrand only works if people notice it, and for a digital bank the website is where most new customers first look. The website had to make the new brand visible and get people to download the app.",
        ),
      ],
    },
    {
      id: "challenge",
      label: "Challenge",
      title: "The Challenge",
      blocks: [
        paragraph("Designing one website that does five jobs at once:"),
        list([
          "Show off the new brand without making the page slow or hard to read.",
          "Build motion into the website so the page reveals itself as visitors scroll.",
          "Explain a bank in seconds, from transfers and savings to cards, loans, investments, and Premium.",
          "Send visitors to the app, because Kuda is an app-first bank and the download is the conversion.",
          "Serve individuals and business owners without confusing either audience.",
        ]),
        paragraph(
          "It also had to be something marketing could run without engineering help, with banners and sections they could switch on and off.",
        ),
      ],
    },
    {
      id: "app-first",
      label: "App first",
      title: "Design principle: everything points to the app",
      blocks: [
        paragraph(
          "Because Kuda is app-first, I treated every section as a step toward one action. The hero ends in Download Kuda. The call to action is device specific, so a phone visitor goes to the right store.",
        ),
        paragraph(
          "The information architecture (IA) also called for a persistent mobile bar. We chose a persistent Join Kuda button at the bottom of the screen, where visitors could reach it with their thumbs.",
        ),
        phones(
          image(
            "app-first-mobile",
            "Kuda homepage on mobile with the persistent Join Kuda button",
          ),
        ),
      ],
    },
    {
      id: "desktop",
      label: "Hero",
      title: "Telling the story in the hero",
      blocks: [
        paragraph(
          "The line “More from your money, More for your life” carries the More Life brand straight into the first screen.",
        ),
        devices(
          image(
            "homepage-front",
            "Desktop homepage introducing Kuda’s More Life brand",
          ),
        ),
        paragraph(
          "Below it, a trust row puts the proof next to the promise: 4.8 stars on the App Store and 4.5 on Google Play. I also created a dedicated section for Kuda’s milestone of over 8 million customers.",
        ),
        phones(
          image(
            "customer-trust-mobile",
            "Mobile homepage trust signals and 8 million customers section",
          ),
        ),
      ],
    },
    {
      id: "spend",
      label: "Send, Spend, Save",
      title: "Explaining the bank in three words",
      blocks: [
        paragraph(
          "The IA grouped the core product into Send, Spend and Save. I designed each as its own section with a short headline, one line of copy, and one action.",
        ),
        list([
          "Send: Send money fast, schedule payments, and get 25 free transfers every month.",
          "Spend: Scan to pay, get a physical or virtual debit card, and earn Kuda Coins as you spend.",
          "Save: Save automatically with Spend+Save, set savings goals, and earn up to 16% interest.",
        ]),
        paragraph(
          "A short product video shows the app working in each section, and photography anchors the brand. A visitor can understand what the bank does after a quick scan.",
        ),
        devices(
          image(
            "spend-front",
            "Desktop Spend section showing the debit card and product video",
          ),
        ),
      ],
    },
    {
      id: "premium",
      label: "Premium",
      title: "Bringing Premium to the website",
      blocks: [
        paragraph([
          "Premium was a major product I had designed in the app. The website needed to introduce the rewards program so a visitor could see its benefits before opening an account. The same language carries into the app. ",
          {
            label: "See the Premium case study.",
            href: "/case-studies/kuda-rewards",
          },
        ]),
        devices(
          image(
            "premium-website-desktop",
            "Kuda Premium rewards section on desktop",
          ),
          image(
            "premium-website-mobile",
            "Kuda Premium rewards section on mobile",
          ),
        ),
      ],
    },
    {
      id: "other-products",
      label: "Other Products",
      title: "Showcasing our other products",
      blocks: [
        paragraph(
          "I wanted to highlight Overdraft, Investments, and Spending Insights. Each card leads to its product page, and the insights card links to Premium because it is a Premium feature.",
        ),
        paragraph(
          "I consolidated the cards into one view. As the visitor scrolls, the next card comes into view.",
        ),
        devices(
          image(
            "other-products-desktop",
            "Spending insights in the homepage’s product showcase",
          ),
        ),
      ],
    },
    {
      id: "value-in-numbers",
      label: "Value in numbers",
      title: "Showing the value in numbers",
      blocks: [
        paragraph(
          "The IA asked for a comparison of Kuda with traditional banks on fees. The final section, “Switch to more rewarding banking,” puts it in a simple two-column table that scrolls cleanly on mobile. Visitors deciding whether to switch can compare the numbers directly.",
        ),
        devices(
          image(
            "fee-comparison-desktop",
            "Kuda’s fee comparison table on desktop",
          ),
          image(
            "fee-comparison-mobile",
            "Kuda’s fee comparison table on mobile",
          ),
        ),
      ],
    },
    {
      id: "offering",
      label: "Offering page",
      title: "Designing the Kuda offering page",
      blocks: [
        paragraph(
          "I designed an offering page, Explore what Kuda offers, as the one place that shows the full range. It grew out of the IA’s product ecosystem section and splits into two groups: Products and Services.",
        ),
        paragraph(
          "Products are decisions, and services are habits. Giving each its own size and weight lets a visitor scan the page and find what they came for in seconds.",
        ),
        {
          kind: "figure",
          layout: "offering",
          images: [
            image(
              "offering-desktop",
              "Explore what Kuda offers, desktop design",
              265 / 761,
            ),
            image(
              "offering-mobile",
              "Explore what Kuda offers, mobile design",
              116 / 774,
            ),
          ],
        },
      ],
    },
    {
      id: "templates",
      label: "Templates",
      title:
        "Product and Service page templates for both Personal and Business site",
      blocks: [
        paragraph(
          "The offering page links to a page for each product and service. I designed a single template to keep those pages consistent across the personal and business websites.",
        ),
        paragraph(
          "The same template made it possible to build out the Kuda Business site at this scale. A few changes to the product imagery show how each product works in the app.",
        ),
      ],
    },
    {
      id: "business",
      label: "Business site",
      title: "The Kuda Business website",
      blocks: [
        paragraph([
          "For ",
          { label: "Kuda Business", href: "https://www.kuda.com/business/" },
          ", I designed the landing page and created the structure and template for its pages. That gave Damilola Afolabi, the Kuda Business designer, a consistent base to build out the rest of the site.",
        ]),
        devices(
          image(
            "business-site-desktop",
            "Kuda Business landing page on desktop",
          ),
          image("business-site-mobile", "Kuda Business landing page on mobile"),
        ),
      ],
    },
    {
      id: "design-system",
      label: "Design system",
      title: "A design system and controls marketing can use",
      blocks: [
        paragraph(
          "I led the design system for the website and worked with Mano and Pelumi to align it with the app. Each section is a reusable component, so new pages can be assembled from the system.",
        ),
        {
          kind: "figure",
          layout: "design-board",
          images: [
            image(
              "design-components",
              "Buttons, icons, and component states",
              642 / 711,
            ),
            image(
              "design-typography",
              "Kuda website typography and text styles",
              1800 / 1208,
            ),
            image(
              "design-templates",
              "Responsive website component templates",
              1800 / 1404,
            ),
            image(
              "design-layouts",
              "Kuda website layouts and reusable modules",
              1800 / 2640,
            ),
          ],
        },
        paragraph(
          "The IA also asked for controls marketing could use without engineering: switch the hero carousel or utility banner on or off, edit the trust numbers, and turn the Premium module, testimonials, and business nudge on or off. I designed each component to work with those sections present or absent.",
        ),
        {
          kind: "figure",
          layout: "design-board",
          images: [
            image(
              "marketing-controls",
              "Component options and layouts for marketing controls",
              1800 / 2357,
            ),
          ],
        },
        { kind: "heading", text: "Acknowledgements" },
        paragraph(
          "Romney Taylor, Barkas (Branding), Damilola Afolabi, Veronika Khomyn, Onowomano Iluezi, and Oluwapelumi Abimbola.",
        ),
      ],
    },
  ],
};

export default website;
