import type {
  CaseBlock,
  CaseImage,
  CaseNote,
  CaseStudy,
} from "@/types/case-studies";
import { image } from "./case-image";

const paragraph = (text: string): CaseBlock => ({ kind: "paragraph", text });
const heading = (text: string): CaseBlock => ({ kind: "heading", text });
const list = (items: string[], ordered = false): CaseBlock => ({
  kind: "list",
  items,
  ordered,
});
const artwork = (
  asset: string,
  alt: string,
  aspect: number,
  caption?: string,
): CaseBlock => ({
  kind: "figure",
  layout: "artwork",
  images: [image(asset, alt)],
  aspect,
  caption,
});
const phones = (
  images: CaseImage[],
  caption?: string,
  notes?: CaseNote[],
): CaseBlock => ({
  kind: "figure",
  layout: "phones",
  images,
  caption,
  notes,
});
const plus = image(
  "kuda-rewards-plus",
  "Plus rewards and progress toward Premium",
);
const premium = image(
  "kuda-rewards-premium",
  "Premium benefits and coin balance",
);
const platinum = image(
  "kuda-rewards-platinum",
  "Platinum priority banking benefits",
);
const dashboard = image(
  "kuda-banking-home-screen",
  "Kuda dashboard with the new branding",
);
const rewards: CaseStudy = {
  title: "Premium Reward Program",
  company: "Kuda",
  summary:
    "As the lead designer on Kuda's Growth team, I designed the bank's first reward system (Premium V1), then redesigned it from the ground up and introduced Plus, an entry tier that gives KYC Tier 3 users a visible status to earn coins.",
  facts: [
    ["Timeline", "2024 - 2026"],
    ["Role", "Lead Designer"],
    ["Scope", "UI/UX, Gamification, Creative Direction"],
    ["Product", "0–1, B2C, Rewards, Fintech"],
    ["Surfaces", "iOS, Android"],
  ],
  phoneFrame: "mockup-iphone-16-pro-front-frame",
  hero: { kind: "figure", layout: "phones", images: [plus, premium, platinum] },
  sections: [
    {
      id: "intro",
      label: "Intro",
      blocks: [
        paragraph(
          "Kuda is a digital bank growing fast with Gen Z customers. The business wanted to reach more customers over 30, whose deposits and credit needs are worth more, and to stop losing customers after sign-up.",
        ),
      ],
    },
    {
      id: "impact",
      label: "Impact",
      blocks: [
        paragraph(
          "Retention had been getting worse since October, and revenue metrics were low at the end of each quarter. Leadership’s bet was a loyalty program that rewards people for transacting, keeping a balance, and staying engaged while making rewards feel exclusive.",
        ),
      ],
    },
    {
      id: "challenge",
      label: "Challenge",
      title: "The Challenge",
      blocks: [
        paragraph(
          "How do you build a rewards program that raises retention and revenue without giving away more than the business earns, and that a customer can understand in a single glance?",
        ),
        paragraph(
          "That question came back twice. First when we built Premium from nothing (V1), and again when customers told us V1 was confusing (V2). Along the way we also had to get more customers to the tier where rewards start.",
        ),
      ],
    },
    {
      id: "approach",
      label: "Approach",
      title: "My role and approach",
      blocks: [
        paragraph(
          "I worked on the Growth team alongside product, research, and engineering colleagues. I led design and creative direction and owned research synthesis, concepts, UI, prototypes, and handoff.",
        ),
        paragraph(
          "I treated it as a retention problem first. Before drawing screens, I wanted proof of where we were losing people.",
        ),
      ],
    },
    {
      id: "research",
      label: "Research",
      title: "Finding where retention breaks",
      blocks: [
        paragraph(
          "I went through retention curves and cohort data in Mixpanel. The higher the KYC tier, the more engaged the customers were.",
        ),
        list([
          "Tier 1 to Tier 3 conversion averaged 4.87% over six months.",
          "89% of Tier 3 customers completed a transaction in week one. Their retention stayed stable from week 5 to week 11.",
          "Tier 1 and Tier 2 customers dropped off sharply across 180 days.",
        ]),
        artwork(
          "retention-by-kyc-tier",
          "Mixpanel retention curves by KYC tier",
          1600 / 363,
          "T3 customers retain best at every point.",
        ),
        paragraph(
          "Tier 3 was the stepping stone into VIP rewards. Upgrading to Tier 3 could feel like an achievement and give customers a reason to keep transacting.",
        ),
        heading("Listening to customers"),
        paragraph(
          "We ran a survey with 10,000 Kuda customers in SurveyMonkey and held about eight interviews with users and non-users.",
        ),
        list([
          "80% were likely to take part in a loyalty program.",
          "75% wanted rewards in the form of cashback.",
          "59% wanted a credit feature as part of the offers.",
        ]),
        artwork(
          "loyalty-survey",
          "SurveyMonkey responses on interest in a Kuda loyalty program",
          1600 / 1060,
        ),
        paragraph(
          "I also audited how Access Bank, Standard Chartered, Stanbic IBTC, Carbon, PalmPay, Cowrywise, and ALAT show tiers and benefits. Most programs relied on cashback, points, or partner offers. The best tied benefits to a visible status.",
        ),
      ],
    },
    {
      id: "concepts",
      label: "Concepts",
      title: "Exploring concepts",
      blocks: [
        paragraph(
          "I ran an affinity mapping session in FigJam with the Growth team. We added ideas, voted, and evaluated the top ideas as features. Three directions came out of it.",
        ),
        list(
          [
            "Simple loyalty tier. Easy to understand, but with little reason to keep transacting.",
            "Points-based cashback. Strong with customers, but costly if unmanaged.",
            "Combined points that unlock cashback, status, and features through everyday behaviour.",
          ],
          true,
        ),
        paragraph(
          "We chose the third option. It rewarded the behaviour the business needed and protected the program’s profitability.",
        ),
        artwork(
          "rewards-concepts",
          "FigJam affinity map for the rewards proposition",
          1600 / 504,
        ),
      ],
    },
    {
      id: "premium-v1",
      label: "Premium V1",
      title: "Premium V1: the proposition",
      blocks: [
        paragraph(
          "Premium is for middle to high income customers, including salary earners, small business owners, and frequent transactors.",
        ),
        list([
          "Only Tier 3 customers in good standing earn coins.",
          "A qualifying transaction over ₦1,000 earns one coin. Transfers, airtime, bill payments, gift cards, and cardless payments qualify. Reversals and interest repayments are excluded.",
          "Keeping an average balance of ₦50,000 over 30 days earns 25 coins.",
          "Reach 50 coins in a month and you are automatically upgraded to Premium.",
          "One coin is worth ₦1.",
        ]),
        paragraph(
          "The dashboard gets a Premium background. Progress bars and badges make progress visible on the rewards page, which also leads to offers and cashback.",
        ),
        phones(
          [
            image("premium-v1-dashboard", "Kuda dashboard before the rebrand"),
            image("premium-v1-rewards", "Original Premium rewards design"),
          ],
          undefined,
          [
            {
              text: "V1 designs with old Kuda brand",
              side: "right",
              at: [100, 53],
              curve: "down",
            },
          ],
        ),
      ],
    },
    {
      id: "premium-v2",
      label: "Premium V2",
      title: "Premium V2: fixing what customers could not understand",
      blocks: [
        paragraph(
          "After V1 shipped, customers struggled to find their benefits and understand the difference between the coin bar, coin jar, and cashback wallet. V2 made benefits easier to locate and the coin system easier to read at a glance.",
        ),
        list([
          "The dashboard remains the entry point, with a coin count in the top navigation.",
          "A dedicated Your Premium Benefits section has a View All grid for cashback, overdraft, and better returns.",
          "Coins, History, and Offers have distinct tabs.",
          "The updated Kuda brand gives the program a more recognisable visual identity.",
        ]),
        phones([dashboard, premium], undefined, [
          {
            text: "V2 design with the new Kuda brand",
            side: "left",
            at: [0, 33],
            curve: "down",
          },
        ]),
        phones(
          [
            image("premium-v2-history", "Premium coin history"),
            image("premium-v2-offers", "Premium partner offers"),
          ],
          "History and Offers",
        ),
      ],
    },
    {
      id: "plus",
      label: "Plus",
      title: "Plus: giving Tier 3 a status",
      blocks: [
        paragraph(
          "The data pointed at Tier 3, so I proposed a loyalty ladder of Tier 1, Tier 2, Plus (Tier 3), Premium, and Platinum.",
        ),
        paragraph(
          "Plus gives customers who upgrade a sense of achievement and gives everyone else a status to work toward. It becomes the entry to Rewards. If a customer drops back to Plus, the design shows which benefits are exclusive to Premium and how to earn them again.",
        ),
        phones([plus]),
      ],
    },
    {
      id: "badges",
      label: "Badges",
      title: "Crafting the badges (AI generated)",
      blocks: [
        paragraph(
          "I designed a badge for each tier. It’s the first thing a customer sees when they reach, lose, or aim for a tier.",
        ),
        paragraph(
          "Following Kuda’s brand guidance, I used Midjourney to draft badge iterations in the hand-drawn, crayon-style illustration language. I refined the final badges with a metallic finish.",
        ),
        {
          kind: "figure",
          layout: "badges",
          images: [
            image("plus-badge", "Purple Plus badge"),
            image("premium-badge", "Blue Premium badge"),
            image("platinum-badge", "Platinum crown badge"),
          ],
        },
      ],
    },
    {
      id: "personalizing",
      label: "Personalizing",
      title: "App customization",
      blocks: [
        paragraph(
          "In Q3 of 2025 I designed app customization, so customers could change the app’s appearance and choose their app icon.",
        ),
        paragraph(
          "This connects rewards to the app customers open every day. More than 6,000 customers personalized their app at launch.",
        ),
        phones(
          [
            image(
              "appearance-backgrounds",
              "Appearance screen with app background choices",
            ),
            image(
              "appearance-icons",
              "Appearance screen with alternative app icons",
            ),
          ],
          undefined,
          [
            {
              text: "Choosing app background images",
              side: "left",
              at: [0, 47],
              curve: "up",
            },
            {
              text: "Changing app icons",
              side: "right",
              at: [100, 47],
              curve: "up",
            },
          ],
        ),
      ],
    },
    {
      id: "cashback",
      label: "Cashback",
      title: "Cashback system",
      blocks: [
        paragraph(
          "After a customer unlocks Premium with their first 50 coins, each additional coin becomes cashback. At one coin to ₦1, 50 coins becomes ₦50 of cashback.",
        ),
        paragraph(
          "Customers can apply cashback to bill payments. The discounted price appears up front, and customers can turn off the reward wallet to save cashback for another bill.",
        ),
        phones(
          [
            image("cashback-airtime", "Airtime purchase with cashback applied"),
            image(
              "cashback-confirmation",
              "Bill payment confirmation with a cashback toggle",
            ),
          ],
          "Example: Making an airtime bill payment",
        ),
        list([
          "With an empty balance, Earn rewards gives customers three ways to start earning: Send, Pay, and Refer.",
          "With cashback available, Pay a bill takes the customer straight to the Pay screen.",
        ]),
        phones([
          image("cashback-empty-wallet", "Reward wallet with an empty balance"),
          image(
            "cashback-funded-wallet",
            "Reward wallet with cashback available",
          ),
        ]),
      ],
    },
    {
      id: "upselling",
      label: "Upselling",
      title: "Upselling Premium to lower tiers",
      blocks: [
        paragraph(
          "The Premium prompt appears when customers try to use a Premium feature, such as Budgeting from Transaction History. Tier 3 customers are prompted to earn coins, while Tier 1 and 2 customers are prompted to upgrade their account.",
        ),
        phones(
          [
            image(
              "transaction-history",
              "Transaction History with the Budgeting control in the top right",
            ),
          ],
          undefined,
          [{ text: "Budgeting entry point", at: [63.3, 17.3], ring: 12.5 }],
        ),
        phones(
          [
            image(
              "premium-upsell-tier-three",
              "Budgeting prompt with an Earn Coins action",
            ),
            image(
              "premium-upsell-lower-tiers",
              "Budgeting prompt with an Upgrade Now action",
            ),
          ],
          "Tier 3 and Tier 1–2 prompts",
          [
            {
              text: "Tier 3 users. CTA reads Earn coins.",
              side: "left",
              at: [0, 79],
              curve: "down",
            },
            {
              text: "Tier 1 & 2 users. CTA reads Upgrade.",
              side: "right",
              at: [100, 79],
              curve: "down",
            },
          ],
        ),
      ],
    },
    {
      id: "guardrails",
      label: "Guardrails",
      title: "Edge cases and guardrails",
      blocks: [
        list([
          "Round-tripping: cap how many coins customers can earn sending money back and forth between two accounts.",
          "Overdrafts: customers who owe the bank do not earn coins on transactions.",
        ]),
      ],
    },
    {
      id: "platinum",
      label: "Platinum",
      title:
        "Platinum V1: a priority banking tier for Kuda’s highest-value customers (in development)",
      blocks: [
        paragraph(
          "Platinum sits above Premium and gives customers financial advantages, access, and priority. This section covers the strategy and design work while Platinum is in development.",
        ),
        heading("The Opportunity"),
        paragraph(
          "Some customers outgrow Premium. They have high, steady balances and inflows, make high-value transactions, and expect faster, more reliable service. Kuda calls this group Nigeria’s emerging affluent segment.",
        ),
        heading("How customers qualify"),
        paragraph(
          "Qualification should feel clear, fair, and visible. I worked from a hybrid model with three paths.",
        ),
        list([
          "Invitation.",
          "Financial: a higher sustained balance, for example ₦10 million.",
          "Paid: a monthly subscription, for example ₦10,000–₦20,000, for customers who want access straight away.",
        ]),
        paragraph("We explored the financial pathway."),
        phones(
          [platinum],
          "Financial: a higher sustained balance (for example ₦10 million)",
        ),
        phones(
          [
            image("platinum-balance-warning", "Platinum balance warning"),
            image(
              "platinum-benefits-and-offers",
              "Platinum lifestyle benefits and offers",
            ),
          ],
          "Platinum warning screen when the balance drops below the required amount",
        ),
        heading("The idea"),
        paragraph(
          "Platinum continues the same journey with five groups of benefits.",
        ),
        list([
          "Financial advantage",
          "Priority experience",
          "Access and exclusivity",
          "Utility and productivity",
          "Platinum Card",
        ]),
        phones([
          image(
            "platinum-welcome",
            "Welcome to Platinum benefits introduction",
          ),
        ]),
        heading("Platinum App Customization"),
        paragraph(
          "Platinum customers can change the look of the whole app with a theme paired to a background image. The first change starts when a customer upgrades, so their new status is visible across the home screen and app.",
        ),
        phones([
          dashboard,
          image(
            "platinum-themed-dashboard",
            "Kuda dashboard with a Platinum theme",
          ),
        ]),
        paragraph(
          "In Appearance, customers choose a background. The theme follows the image: Marina uses cool purple, Crimson uses warm red, and Pine uses green.",
        ),
        phones([
          image("platinum-default-theme", "Default Kuda appearance"),
          image("platinum-marina-theme", "Marina Platinum theme"),
          image("platinum-crimson-theme", "Crimson Platinum theme"),
          image("platinum-pine-theme", "Pine Platinum theme"),
        ]),
      ],
    },
    {
      id: "results",
      label: "Results",
      title: "Results",
      blocks: [
        paragraph(
          "Premium and Plus shipped and reached 256,000 Premium users.",
        ),
        list([
          "152,000 customers personalized the app by choosing their own themes and icons.",
          "92,000 customers used every Premium feature.",
          "Premium retention rose 82%, with an 18.85% renewal rate.",
          "V2 clarified where to find benefits, what the coin bar and coin jar mean, and how cashback works.",
        ]),
        heading("Acknowledgements"),
        paragraph(
          "Built with love by the Kuda Growth team: Scott Hirst, Uyi Oriaghan, Ikenna Ugwuegbulam, Lazar Popovic, Sonali Bhattacharjee, Olamide Fawole, Nasiru Danjuma, Chibuikem Akpaka, Simon Ojok, Oluyimika Sosanya, and Castro Ilobah.",
        ),
      ],
    },
  ],
};

export default rewards;
