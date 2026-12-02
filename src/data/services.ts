export type ServiceIconName =
  | "code"
  | "landmark"
  | "network"
  | "workflow"
  | "compass"
  | "shieldCheck";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  icon: ServiceIconName;
  summary: string;
  detailedDescription: string;
  capabilities: string[];
  businessOutcome: string;
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    icon: "code",
    summary:
      "End-to-end engineering of resilient web, mobile, and enterprise applications tailored to your exact operational model.",
    detailedDescription:
      "We design and engineer bespoke software products from architecture through production deployment. Every application is built for maintainability, security, and smooth adoption by both internal teams and external customers.",
    capabilities: [
      "Web application development",
      "Mobile application development",
      "Enterprise software solutions",
      "Custom business applications",
    ],
    businessOutcome:
      "Software aligned to how your organisation actually works—eliminating workarounds and accelerating delivery.",
    idealFor:
      "Growing companies and institutions modernising core systems or launching dedicated digital products.",
  },
  {
    id: "fintech-solutions",
    title: "Financial Technology Solutions",
    shortTitle: "Fintech Solutions",
    icon: "landmark",
    summary:
      "Secure digital payment systems, collections infrastructure, wallet ledgers, and automated transaction reconciliation.",
    detailedDescription:
      "Drawing from our deep domain focus in financial technology, we build reliable payment infrastructure and financial platforms with strict ledger accuracy, auditability, and seamless settlement flows.",
    capabilities: [
      "Digital payment platforms",
      "Payment collections",
      "Wallet and financial account management",
      "Transaction processing and reconciliation",
    ],
    businessOutcome:
      "Faster collections, transparent financial records, and dependable settlement workflows across channels.",
    idealFor:
      "Financial institutions, schools, merchants, and enterprises managing high-volume payment operations.",
  },
  {
    id: "digital-platforms",
    title: "Digital Platforms and API Integrations",
    shortTitle: "Platforms & APIs",
    icon: "network",
    summary:
      "Connected cloud platforms, clean API layers, and enterprise integrations that unify fragmented business software.",
    detailedDescription:
      "Modern organisations rely on interconnected tools. We architect cloud-native digital platforms and robust API integrations that allow payment gateways, ERPs, identity systems, and partner services to exchange data reliably.",
    capabilities: [
      "API development and integration",
      "System integrations",
      "Cloud-based applications",
      "Digital infrastructure",
    ],
    businessOutcome:
      "Unified data flow across systems with fewer manual handoffs and a stronger foundation for future expansion.",
    idealFor:
      "Organisations connecting legacy software, third-party payment rails, and cloud services into one ecosystem.",
  },
  {
    id: "business-automation",
    title: "Business Automation",
    shortTitle: "Business Automation",
    icon: "workflow",
    summary:
      "Intelligent workflow automation, operational optimisation, and real-time reporting that remove repetitive bottlenecks.",
    detailedDescription:
      "We identify high-friction manual processes across finance, administration, and operations, and replace them with automated digital workflows backed by clear reporting and operational visibility.",
    capabilities: [
      "Workflow automation",
      "Business process optimisation",
      "Operational automation",
      "Reporting and analytics",
    ],
    businessOutcome:
      "Reduced operational overhead, fewer manual errors, and timely executive insights for better decisions.",
    idealFor:
      "Operations-heavy teams looking to scale output without linearly increasing administrative workload.",
  },
  {
    id: "technology-consulting",
    title: "Technology Consulting",
    shortTitle: "Tech Consulting",
    icon: "compass",
    summary:
      "Pragmatic technical advisory, architecture reviews, and digital transformation roadmaps grounded in business value.",
    detailedDescription:
      "Before writing a single line of code, sound architectural decisions save months of rework. Our engineering leaders partner with executives and product teams to define practical roadmaps and scalable technology strategies.",
    capabilities: [
      "Technical advisory",
      "Digital transformation",
      "Software architecture",
      "Technology strategy",
    ],
    businessOutcome:
      "Clear technical direction, well-scoped investment decisions, and architecture built to evolve cleanly.",
    idealFor:
      "Leadership teams planning major platform upgrades, new product initiatives, or vendor evaluations.",
  },
  {
    id: "support-maintenance",
    title: "Software Support and Maintenance",
    shortTitle: "Support & Maintenance",
    icon: "shieldCheck",
    summary:
      "Ongoing application care, proactive monitoring, and performance optimisation to keep critical software dependable.",
    detailedDescription:
      "Software creates lasting value when it remains fast, secure, and continuously supported after launch. We provide structured maintenance, system monitoring, and responsive technical support for business-critical platforms.",
    capabilities: [
      "Application maintenance",
      "Performance optimisation",
      "Technical support",
      "System monitoring",
    ],
    businessOutcome:
      "Sustained system reliability, faster incident resolution, and predictable long-term software health.",
    idealFor:
      "Businesses requiring a dependable engineering partner to safeguard mission-critical applications.",
  },
];
