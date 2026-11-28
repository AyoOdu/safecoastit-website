// Site configuration - Edit this file to update website content

export const contact = {
  email: "support@safecoastit.com",
  phone: "0431 905 982",
  phoneRaw: "0431905982", // For tel: links
  location: "Wellard, WA 6170",
  abn: "25 926 630 650",
};

// Top navigation (anchor links to sections on the home page)
export const nav = [
  { label: "Services", href: "#services" },
  { label: "How we work", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Perth-based · Australian-owned",
  headline: "Practical technology that helps your business run better",
  subheadline:
    "From AI automation to secure eCommerce, Safe Coast IT designs, builds and supports the systems Australian businesses rely on. We work alongside your team, in plain English, until it works.",
  ctaText: "Book a free consultation",
  ctaLink: `mailto:${contact.email}?subject=Free%20Consultation%20Request`,
  secondaryCta: "See our services",
  secondaryCtaLink: "#services",
  // Short list shown in the card beside the headline
  highlights: [
    "AI automation & workflows",
    "Forward deployed engineers",
    "eCommerce & marketplaces",
    "Security built in from day one",
  ],
};

/*
 * SERVICES
 * ---------------------------------------------------------------
 * Services are grouped. To add, remove or reorder a service, edit
 * the arrays below; the page layout updates automatically.
 *
 *  - icon:    one of "spark" | "people" | "chat" | "cart" | "swap" |
 *             "store" | "flag" | "shield" (see src/components/Icon.astro)
 *  - draft:   true marks PLACEHOLDER copy. A "Draft copy" badge shows
 *             in local dev only, as a reminder to finalise the wording.
 */
export type Service = {
  icon: string;
  title: string;
  summary: string;
  items: string[];
  draft?: boolean;
};

export type ServiceGroup = {
  id: string;
  label: string;
  intro: string;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "ai",
    label: "AI & Automation",
    intro:
      "Put AI to work on the repetitive parts of your business, with an engineer who stays until it is delivering value.",
    services: [
      {
        icon: "spark",
        title: "AI Automation",
        // PLACEHOLDER copy, to be finalised
        summary:
          "Automate repetitive admin, data entry and reporting by connecting AI to the tools you already use.",
        items: [
          "Workflow & process automation",
          "Document and email processing",
          "Reporting and data clean-up",
        ],
        draft: true,
      },
      {
        icon: "people",
        title: "Forward Deployed Engineering",
        // PLACEHOLDER copy, to be finalised
        summary:
          "An engineer embedded with your team to find the highest-value AI opportunities, then build and ship them alongside you.",
        items: [
          "On-site or remote, working inside your team",
          "Rapid prototypes to production tools",
          "Training and handover to your staff",
        ],
        draft: true,
      },
      {
        icon: "chat",
        title: "AI Assistants & Integrations",
        // PLACEHOLDER copy, to be finalised
        summary:
          "Custom assistants and internal tools that answer questions from your own data, securely.",
        items: [
          "Customer support & internal knowledge assistants",
          "Integration with your CRM, inbox and storefront",
          "Privacy and access controls by design",
        ],
        draft: true,
      },
    ],
  },
  {
    id: "commerce",
    label: "eCommerce & Marketplaces",
    intro:
      "Launch, migrate and scale your online store and marketplace channels with a trusted local partner.",
    services: [
      {
        icon: "cart",
        title: "eCommerce Website Development",
        summary:
          "Secure, scalable eCommerce websites built for performance, compliance and growth.",
        items: ["Shopify", "Squarespace", "BigCommerce"],
      },
      {
        icon: "swap",
        title: "Platform Migration",
        summary: "Zero-stress migrations with minimal downtime.",
        items: [
          "Legacy to Shopify / BigCommerce",
          "Platform-to-platform replatforming",
          "Data integrity & SEO preservation",
        ],
      },
      {
        icon: "store",
        title: "Marketplace Enablement",
        summary:
          "End-to-end marketplace onboarding, feed setup and optimisation.",
        items: ["Google Shopping", "Amazon", "eBay", "Catch", "Kogan"],
      },
      {
        icon: "flag",
        title: "Australian Retailer Integrations",
        summary:
          "Navigate complex onboarding requirements with a trusted local partner.",
        items: [
          "Woolworths Marketplace",
          "Big W Marketplace",
          "Bunnings Marketplace",
        ],
      },
    ],
  },
];

// "How we work" steps
export const processSteps = [
  {
    title: "Discover",
    text: "A free consultation to understand your business, your goals and where technology can help most.",
  },
  {
    title: "Plan",
    text: "A clear, fixed-scope proposal in plain English. No jargon, no surprises.",
  },
  {
    title: "Build",
    text: "We build alongside your team, sharing progress early and often.",
  },
  {
    title: "Support",
    text: "Training, handover and ongoing support so the solution keeps delivering.",
  },
];

export const about = {
  title: "About Safe Coast IT",
  content: [
    "Safe Coast IT Services is an Australian-owned IT services provider based in Wellard, Western Australia. We help businesses adopt technology that makes a measurable difference, from AI-powered automation to secure online stores and marketplace channels.",
    "Our technicians are TAFE Cybersecurity certified, so every solution is built using security best practices from the ground up. We prioritise reliability and clear communication, and we focus on long-term partnerships rather than quick fixes.",
  ],
};

/*
 * COMMUNITY SUPPORT
 * Shown as a card in the About section. Set `show: false` to hide it.
 */
export const community = {
  show: true,
  title: "Proud supporter of our paramedics",
  text: "Safe Coast IT is a local supporter of Ambulance Active, the magazine of the Australasian Council of Ambulance Unions, which represents paramedics from ambulance services across Australia.",
  linkText: "Visit Ambulance Active",
  link: "https://ambulanceactive.com.au",
};

export const trustSignals = [
  {
    icon: "flag-au",
    text: "Australian-owned & operated",
  },
  {
    icon: "shield",
    text: "TAFE Cybersecurity certified",
  },
  {
    icon: "check",
    text: "Marketplace compliance focused",
  },
  {
    icon: "chat",
    text: "Clear communication, no jargon",
  },
];

// WA suburbs we service
export const serviceAreas = [
  "Perth",
  "Wellard",
  "Baldivis",
  "Cannington",
  "Rockingham",
  "Mandurah",
  "Fremantle",
  "Joondalup",
  "Midland",
  "Armadale",
  "Cockburn",
  "Kwinana",
  "Wanneroo",
  "Stirling",
  "Canning",
  "Gosnells",
  "Melville",
  "Belmont",
  "Victoria Park",
  "South Perth",
];

// SEO configuration
export const seo = {
  keywords: [
    // Service keywords
    "eCommerce development Perth",
    "Shopify developer Perth",
    "BigCommerce developer WA",
    "marketplace integration Australia",
    "Amazon seller setup Perth",
    "eBay store setup Perth",
    "Woolworths marketplace integration",
    "eCommerce migration services",
    "online store development Perth",
    "Squarespace developer Perth",
    // Location keywords
    "eCommerce Wellard",
    "web developer Baldivis",
    "IT services Cannington",
    "eCommerce Rockingham",
    "Shopify developer Mandurah",
    "online store Fremantle",
    "eCommerce solutions Perth metro",
    "IT services South Perth",
    "web development Western Australia",
    // Trust keywords
    "certified cybersecurity Perth",
    "secure eCommerce development",
    "TAFE certified IT services",
  ],
  ogImage: "/images/og-image.svg",
};
