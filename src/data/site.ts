export interface NavItem {
  label: string;
  href: string;
}

export interface PlaceholderContactItem {
  label: string;
  value: string;
  placeholderNote: string;
  href?: string;
}

export interface SocialPlaceholder {
  name: string;
  handle: string;
  href: string;
  isPlaceholder: boolean;
}

/**
 * Single global URL for Kolekt's pioneer PayGrid application.
 * Update this value to change every PayGrid link across the entire website.
 */
export const PAYGRID_URL = "https://payment-dev.kolekt.cloud/";
export const PAYGRID_DISPLAY_HOST = PAYGRID_URL.replace(
  /^https?:\/\//,
  ""
).replace(/\/$/, "");

export const SITE_CONFIG = {
  companyName: "Kolekt Systems Limited",
  shortName: "Kolekt",
  tagline: "Technology That Moves Business.",
  url: "https://kolekt.cloud",
  seoTitle: "Kolekt Systems Limited | IT Consultancy & Pioneer of PayGrid",
  seoDescription:
    "Kolekt Systems Limited is an IT consultancy building dependable software, digital infrastructure, and our pioneer payment application, PayGrid.",
  copyright: "© 2026 Kolekt Systems Limited. All Rights Reserved.",
  shortDescription:
    "An IT consultancy building dependable software, digital systems, and our pioneer payment platform, PayGrid.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  // Uncomment when ready to make the Team menu visible
  // { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

/**
 * Contact and social details intentionally use clearly marked placeholders
 * until official company details are supplied.
 */
export const CONTACT_DETAILS = {
  email: {
    label: "Email",
    value: "business@kolekt.ng",
    href: "mailto:business@kolekt.ng",
    placeholderNote: "Official Kolekt Systems Limited email address",
  } satisfies PlaceholderContactItem,
  phone: {
    label: "Phone",
    value: "+2348096859251",
    href: "tel:+2348096859251",
    placeholderNote: "Official Kolekt Systems Limited phone line",
  } satisfies PlaceholderContactItem,
  office: {
    label: "Office",
    value: "No. 1A Gabriel Bankole Close, Calm Waters Estate, Amuwo Lagos",
    placeholderNote: "Official Kolekt Systems Limited office address",
  } satisfies PlaceholderContactItem,
  hours: {
    label: "Hours",
    value: "Monday – Friday, Business Hours",
    placeholderNote:
      "Placeholder — update with official operating hours and timezone",
  } satisfies PlaceholderContactItem,
};

export const SOCIAL_LINKS: SocialPlaceholder[] = [
  {
    name: "LinkedIn",
    handle: "[LinkedIn URL — To Be Provided]",
    href: "#social-linkedin-placeholder",
    isPlaceholder: true,
  },
  {
    name: "X (Twitter)",
    handle: "[X / Twitter URL — To Be Provided]",
    href: "#social-x-placeholder",
    isPlaceholder: true,
  },
  {
    name: "GitHub",
    handle: "[GitHub URL — To Be Provided]",
    href: "#social-github-placeholder",
    isPlaceholder: true,
  },
];
