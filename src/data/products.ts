import { PAYGRID_URL } from "@/data/site";

export interface ProductTargetUser {
  segment: string;
  description: string;
}

export interface ProductValuePoint {
  title: string;
  description: string;
}

export interface PayGridScreen {
  id:
    | "dashboard"
    | "guardian-portal"
    | "wallets"
    | "settlements"
    | "ledger"
    | "roles";
  label: string;
  shortLabel: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  audience: "Institution Console" | "Student / Guardian Portal";
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  badge: string;
  tagline: string;
  isFlagship: boolean;
  url: string;
  ctaLabel: string;
  shortDescription: string;
  longDescription: string;
  coreHighlights: string[];
  capabilities: string[];
  targetUsers: ProductTargetUser[];
  businessValue: ProductValuePoint[];
}

export const PAYGRID_SCREENS: PayGridScreen[] = [
  {
    id: "dashboard",
    label: "Executive Dashboard",
    shortLabel: "Dashboard",
    title: "Institutional overview and live inflows",
    summary:
      "Track total inflows, funds available to sweep, pending approvals, and recent ledger activity from one console.",
    image: "/images/paygrid/dashboard.jpg",
    alt: "PayGrid by Kolekt executive dashboard showing inflows, available sweep balance, pending approvals, and recent ledger activity",
    width: 1024,
    height: 520,
    audience: "Institution Console",
  },
  {
    id: "guardian-portal",
    label: "Student & Guardian Portal",
    shortLabel: "Guardian Portal",
    title: "Dedicated virtual accounts and seamless fee payment",
    summary:
      "Give payers clear visibility into wallet balances, outstanding fees, instant payment options, and verified receipts.",
    image: "/images/paygrid/guardian-portal.jpg",
    alt: "PayGrid student and guardian portal displaying virtual account balance, outstanding school fees, and recent transactions",
    width: 1024,
    height: 506,
    audience: "Student / Guardian Portal",
  },
  {
    id: "wallets",
    label: "Wallet Management",
    shortLabel: "Wallets",
    title: "Dedicated virtual accounts and wallet oversight",
    summary:
      "Create and manage student or customer wallets, monitor real-time balances, and filter institutional accounts cleanly.",
    image: "/images/paygrid/wallets.jpg",
    alt: "PayGrid student wallet management view with enrolled student wallets, dedicated virtual accounts, and status controls",
    width: 1024,
    height: 523,
    audience: "Institution Console",
  },
  {
    id: "settlements",
    label: "Settlements & Sweeps",
    shortLabel: "Settlements",
    title: "Automated and manual settlement routing",
    summary:
      "Monitor fund sweeps from individual payment items directly into designated settlement accounts with clear transfer routes.",
    image: "/images/paygrid/settlements.png",
    alt: "PayGrid settlements overview displaying automated and manual fund sweeps and transfer routes to settlement accounts",
    width: 1024,
    height: 529,
    audience: "Institution Console",
  },
  {
    id: "ledger",
    label: "General Ledger",
    shortLabel: "General Ledger",
    title: "Complete transaction processing and audit trail",
    summary:
      "Track every inflow, internal sweep, and external outflow with source-to-destination clarity and advanced filtering.",
    image: "/images/paygrid/ledger.jpg",
    alt: "PayGrid general ledger tracking wallet inflows, internal sweeps, and external outflows with transaction status",
    width: 1024,
    height: 513,
    audience: "Institution Console",
  },
  {
    id: "roles",
    label: "Role Management",
    shortLabel: "Roles & Access",
    title: "Granular institutional permissions and governance",
    summary:
      "Assign tailored access levels across administrators, accountants, managers, staff, and support teams.",
    image: "/images/paygrid/roles.jpg",
    alt: "PayGrid role management interface showing configurable roles and module permissions for institutional teams",
    width: 1024,
    height: 519,
    audience: "Institution Console",
  },
];

/**
 * Data-driven product portfolio structured so additional Kolekt Systems Limited
 * products can be added cleanly alongside PayGrid without redesigning the site.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: "paygrid",
    name: "PayGrid",
    category: "Financial Technology — Payment Infrastructure",
    badge: "Flagship Product",
    tagline: "Digital payment collection and financial management platform",
    isFlagship: true,
    url: PAYGRID_URL,
    ctaLabel: "Discover PayGrid",
    shortDescription:
      "PayGrid is a digital payment collection and financial management platform built by Kolekt Systems Limited to help schools, businesses, and institutions manage payments and financial operations more efficiently.",
    longDescription:
      "Designed as Kolekt Systems Limited's flagship financial technology product, PayGrid unifies digital payment collections, institutional payment management, wallet accounts, transaction processing, automated reconciliation, settlement tracking, financial reporting, and payment integrations inside one reliable workspace.",
    coreHighlights: [
      "Payment collections",
      "Institutional payment management",
      "Wallet management",
      "Transaction processing",
      "Reconciliation and settlement",
      "Financial reporting",
      "Payment integrations",
    ],
    capabilities: [
      "Digital payment collections",
      "Institutional payment management",
      "Wallet and financial account management",
      "Invoicing and payment tracking",
      "Transaction processing and reconciliation",
      "Settlement management",
      "Financial reporting",
      "Payment integrations",
      "Automated notifications",
    ],
    targetUsers: [
      {
        segment: "Schools & Educational Institutions",
        description:
          "Manage tuition billing, fee schedules, instalment tracking, digital receipts, and institutional reconciliation across terms.",
      },
      {
        segment: "Businesses & Commerce Operators",
        description:
          "Issue digital invoices, collect customer payments across channels, monitor inflows, and settle funds with structured audit trails.",
      },
      {
        segment: "Institutions & Multi-Unit Organisations",
        description:
          "Operate structured wallets, departmental accounts, automated notifications, and consolidated financial reporting from one platform.",
      },
    ],
    businessValue: [
      {
        title: "Eliminate manual reconciliation",
        description:
          "Match incoming payments automatically to invoices, institutional records, or customer accounts—reducing administrative overhead and errors.",
      },
      {
        title: "Real-time financial visibility",
        description:
          "Monitor collections, pending invoices, wallet balances, and settlement schedules from clear financial reporting views.",
      },
      {
        title: "Built for clean integrations",
        description:
          "Connect PayGrid with institutional portals, accounting workflows, and notification channels through structured payment integrations.",
      },
    ],
  },
];

export const FLAGSHIP_PRODUCT = PRODUCTS[0];
