export type TeamDepartment = "leadership" | "product" | "engineering";

export interface TeamMember {
  id: string;
  role: string;
  department: TeamDepartment;
  departmentLabel: string;
  /** Replace with the team member's official full name */
  name: string;
  /** Short initials displayed when no headshot photo path is supplied */
  initials: string;
  /** Optional path under /public/images/team/ (e.g. "/images/team/ceo.jpg") */
  photo?: string;
  /** Concise summary of responsibilities and domain focus */
  focus: string;
  responsibilities: string[];
  accent: "green" | "brown" | "charcoal";
  isPlaceholder: boolean;
}

export const TEAM_MEMBERS: TeamMember[] = [
  // Executive Leadership
  {
    id: "ceo",
    role: "Chief Executive Officer (CEO)",
    department: "leadership",
    departmentLabel: "Executive Leadership",
    name: "[CEO Name — To Be Provided]",
    initials: "CEO",
    focus:
      "Leads Kolekt Systems Limited's strategic vision, institutional partnerships, corporate growth, and long-term product direction across fintech and enterprise technology.",
    responsibilities: [
      "Company strategy & governance",
      "Institutional & enterprise partnerships",
      "Product ecosystem expansion",
    ],
    accent: "green",
    isPlaceholder: true,
  },
  {
    id: "cto",
    role: "Chief Technology Officer (CTO)",
    department: "leadership",
    departmentLabel: "Executive Leadership",
    name: "[CTO Name — To Be Provided]",
    initials: "CTO",
    focus:
      "Directs technical architecture, engineering standards, payment infrastructure security, and platform scalability across PayGrid and client systems.",
    responsibilities: [
      "System & cloud architecture",
      "Security & payment infrastructure",
      "Engineering excellence & delivery",
    ],
    accent: "charcoal",
    isPlaceholder: true,
  },

  // Product Management
  {
    id: "product-manager",
    role: "Product Manager",
    department: "product",
    departmentLabel: "Product Management",
    name: "[Product Manager Name — To Be Provided]",
    initials: "PM",
    focus:
      "Bridges customer needs, financial operations, and engineering execution—shaping the PayGrid roadmap and ensuring every release solves real institutional workflows.",
    responsibilities: [
      "PayGrid roadmap & discovery",
      "Customer feedback & UX alignment",
      "Release coordination & adoption",
    ],
    accent: "brown",
    isPlaceholder: true,
  },

  // Engineering Team
  // {
  //   id: "backend-engineer",
  //   role: "Backend & Fintech Infrastructure Engineer",
  //   department: "engineering",
  //   departmentLabel: "Engineering",
  //   name: "[Backend Engineer Name — To Be Provided]",
  //   initials: "BE",
  //   focus:
  //     "Architects and maintains core payment APIs, ledger engines, automated reconciliation pipelines, and settlement integrations built for accuracy and reliability.",
  //   responsibilities: [
  //     "Payment processing & ledger APIs",
  //     "Reconciliation & settlement workflows",
  //     "Database reliability & integrations",
  //   ],
  //   accent: "green",
  //   isPlaceholder: true,
  // },
  // {
  //   id: "frontend-engineer",
  //   role: "Frontend & Product Engineer",
  //   department: "engineering",
  //   departmentLabel: "Engineering",
  //   name: "[Frontend Engineer Name — To Be Provided]",
  //   initials: "FE",
  //   focus:
  //     "Builds fast, accessible web interfaces and institutional dashboards—translating complex financial workflows into intuitive daily experiences.",
  //   responsibilities: [
  //     "Web dashboards & payer portals",
  //     "Design system & accessibility",
  //     "Frontend performance optimisation",
  //   ],
  //   accent: "brown",
  //   isPlaceholder: true,
  // },
  // {
  //   id: "fullstack-engineer",
  //   role: "Full-Stack Software Engineer",
  //   department: "engineering",
  //   departmentLabel: "Engineering",
  //   name: "[Software Engineer Name — To Be Provided]",
  //   initials: "SE",
  //   focus:
  //     "Delivers custom enterprise applications, business automation platforms, and third-party system integrations tailored to client operations.",
  //   responsibilities: [
  //     "Custom web & enterprise software",
  //     "Workflow automation & reporting",
  //     "Testing, monitoring & support",
  //   ],
  //   accent: "green",
  //   isPlaceholder: true,
  // },
];

export const LEADERSHIP_TEAM = TEAM_MEMBERS.filter(
  (m) => m.department === "leadership"
);
export const PRODUCT_TEAM = TEAM_MEMBERS.filter(
  (m) => m.department === "product"
);
export const ENGINEERING_TEAM = TEAM_MEMBERS.filter(
  (m) => m.department === "engineering"
);
