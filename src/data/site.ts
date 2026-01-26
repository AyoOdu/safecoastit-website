// Site configuration - Edit this file to update website content

export const contact = {
  email: "support@safecoastit.com",
  phone: "0431 905 982",
  phoneRaw: "0431905982", // For tel: links
  location: "Wellard, WA 6170",
  abn: "25 926 630 650",
};

export const hero = {
  headline: "Secure eCommerce & Marketplace Solutions — Built Locally in WA",
  subheadline:
    "Safe Coast IT Services helps Australian businesses launch, migrate, and scale across eCommerce platforms and major marketplaces with confidence.",
  ctaText: "Get a Free Consultation",
  ctaLink: `mailto:${contact.email}?subject=Free%20Consultation%20Request`,
  secondaryCta: "Call Us Now",
  secondaryCtaLink: `tel:${contact.phoneRaw}`,
};

export const services = [
  {
    title: "eCommerce Website Development",
    items: ["Shopify", "Squarespace", "BigCommerce"],
    description:
      "Secure, scalable eCommerce websites built for performance, compliance, and growth.",
  },
  {
    title: "Platform Migration",
    items: [
      "Legacy to Shopify / BigCommerce",
      "Platform-to-platform replatforming",
      "Data integrity & SEO preservation",
    ],
    description: "Zero-stress migrations with minimal downtime.",
  },
  {
    title: "Marketplace Enablement",
    items: ["Google Shopping", "Amazon", "eBay", "Catch", "Kogan"],
    description:
      "End-to-end marketplace onboarding, feed setup, and optimisation.",
  },
  {
    title: "Australian Retailer Integrations",
    items: [
      "Woolworths Marketplace",
      "Big W Marketplace",
      "Bunnings Marketplace",
    ],
    description:
      "Navigate complex onboarding requirements with a trusted local partner.",
  },
];

export const about = {
  title: "About Safe Coast IT Services",
  content: [
    "Based in Wellard, Western Australia, Safe Coast IT Services is an Australian-owned IT services provider specialising in secure eCommerce website development, platform migrations, and marketplace enablement for Australian businesses.",
    "We design, build, and support online stores using leading platforms such as Shopify, Squarespace, and BigCommerce, helping businesses launch new eCommerce websites or migrate safely from existing platforms with minimal disruption. Our technicians are TAFE Cybersecurity certified, ensuring every solution is built using security best practices from the ground up — from data protection and access control to platform hardening and compliance.",
    "In addition to eCommerce website development, we support businesses expanding into major online marketplaces including Google Shopping, Amazon, eBay, and key Australian retail platforms such as Woolworths Marketplace, Big W, and Bunnings. We manage onboarding, integrations, product feeds, and optimisation to help businesses scale their online sales channels with confidence.",
    "At Safe Coast IT Services, we prioritise security, reliability, and clear communication. We work closely with our clients to deliver long-term, sustainable solutions — focusing on trusted partnerships rather than quick fixes. As a locally based provider in Western Australia, we understand the needs of Australian businesses and deliver practical, secure eCommerce solutions that support long-term growth.",
  ],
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
