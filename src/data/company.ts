import { PAYGRID_URL } from "@/data/site";

export interface IndustryItem {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  focusAreas: string[];
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: "target" | "layers" | "cpu" | "plug" | "users" | "lifeBuoy";
}

export interface CoreValueItem {
  title: string;
  description: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface StrategicPillar {
  label: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}

export const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    label: "Parent Technology Company",
    title: "Kolekt Systems Limited",
    description:
      "An independent technology company building durable software products and strategic digital systems that help organisations operate smarter.",
    href: "/about",
    cta: "About Kolekt",
  },
  {
    label: "Flagship Fintech Product",
    title: "PayGrid",
    description:
      "Our digital payment collection and financial management platform empowering schools, businesses, and institutions with modern financial operations.",
    href: PAYGRID_URL,
    cta: "Explore PayGrid",
  },
  {
    label: "Engineering Capabilities",
    title: "Software & Digital Infrastructure",
    description:
      "Custom software engineering, API integrations, business automation, and technical advisory designed to solve complex operational challenges at scale.",
    href: "/services",
    cta: "View Services",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "education",
    name: "Education",
    description:
      "Digital payment collection, institutional administration platforms, and automated workflows tailored for schools, colleges, and learning institutions.",
    image: "/images/industry-education.jpg",
    imageAlt:
      "Modern glass university architecture representing education technology",
    focusAreas: [
      "Institutional fee management",
      "Automated reconciliation",
      "Digital portals",
    ],
  },
  {
    id: "financial-services",
    name: "Financial Services",
    description:
      "Reliable payment rails, wallet infrastructure, transaction processing, and reporting systems built for security, accuracy, and operational clarity.",
    image: "/images/industry-fintech.jpg",
    imageAlt:
      "Modern financial workspace representing digital financial services",
    focusAreas: [
      "Payment infrastructure",
      "Wallet & account ledgers",
      "Settlement systems",
    ],
  },
  {
    id: "retail-commerce",
    name: "Retail and Commerce",
    description:
      "Connected commerce applications, invoicing, payment integrations, and operational analytics that help businesses serve customers seamlessly.",
    image: "/images/industry-retail.jpg",
    imageAlt:
      "Contemporary retail checkout counter with modern payment terminal",
    focusAreas: [
      "Payment collections",
      "Order & billing workflows",
      "Customer platforms",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise Organisations",
    description:
      "Scalable custom software, system integrations, and process automation engineered to unify operations across growing teams and business units.",
    image: "/images/industry-enterprise.jpg",
    imageAlt:
      "Modern enterprise conference room and technology engineering workspace",
    focusAreas: [
      "Enterprise applications",
      "API & system integration",
      "Workflow automation",
    ],
  },
];

export const WHY_CHOOSE_KOLEKT: WhyChooseItem[] = [
  {
    title: "Business-focused solutions",
    description:
      "We start with your operational realities and commercial objectives, ensuring every technical decision translates into measurable organisational efficiency.",
    icon: "target",
  },
  {
    title: "Scalable technology architecture",
    description:
      "Systems designed cleanly from day one to accommodate growing transaction volumes, expanding user bases, and new product capabilities.",
    icon: "layers",
  },
  {
    title: "Modern software engineering",
    description:
      "Clean codebases, dependable cloud architectures, and disciplined engineering practices built for long-term maintainability and security.",
    icon: "cpu",
  },
  {
    title: "Seamless system integrations",
    description:
      "Thoughtfully designed APIs and integration layers that connect payment systems, business tools, and institutional workflows without friction.",
    icon: "plug",
  },
  {
    title: "Customer-centric approach",
    description:
      "Intuitive user experiences crafted for administrators, finance teams, and end customers so technology is adopted effortlessly.",
    icon: "users",
  },
  {
    title: "Reliable long-term technical support",
    description:
      "Ongoing monitoring, performance optimisation, and responsive engineering support that keep your platforms dependable well beyond launch.",
    icon: "lifeBuoy",
  },
];

export const COMPANY_PROFILE = {
  intro:
    "Kolekt Systems Limited is a technology solutions company dedicated to developing innovative software products, digital platforms, and financial technology solutions that help businesses and institutions operate smarter, grow faster, and deliver better customer experiences.",
  whoWeAre: [
    "We combine software engineering, product innovation, financial technology, and business understanding to build reliable, scalable, and user-friendly solutions.",
    "Our focus goes beyond software development. We help businesses solve operational challenges, automate processes, improve efficiency, and leverage technology to unlock new opportunities.",
    "As a parent technology company, Kolekt Systems Limited develops proprietary digital products—led by our flagship fintech platform, PayGrid—while partnering with organisations to engineer custom software, payment systems, and digital infrastructure tailored to real-world needs.",
  ],
  mission:
    "To empower businesses and institutions with innovative, accessible, and reliable technology solutions that simplify operations, unlock opportunities, and create lasting value.",
  vision:
    "To become a leading technology company recognised for building impactful digital products and intelligent software solutions that transform how businesses operate and connect with their customers.",
};

export const CORE_VALUES: CoreValueItem[] = [
  {
    title: "Innovation",
    description:
      "We apply practical creativity and modern engineering to solve real operational problems in smarter, more effective ways.",
  },
  {
    title: "Integrity",
    description:
      "We operate with transparency, accountability, and respect—especially when building systems that power critical financial and business operations.",
  },
  {
    title: "Excellence",
    description:
      "We hold our architecture, code quality, user experience, and delivery standards to a consistently high bar.",
  },
  {
    title: "Customer-Centricity",
    description:
      "Every product and service begins with a deep understanding of the people and organisations who rely on it daily.",
  },
  {
    title: "Reliability",
    description:
      "We engineer dependable software and stand behind our systems with responsive, long-term technical stewardship.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Technology and business needs constantly evolve—so we continuously refine our tools, processes, and expertise.",
  },
];

export const OUR_APPROACH: ApproachStep[] = [
  {
    step: "01",
    title: "Discovery & Business Alignment",
    description:
      "We examine operational bottlenecks, financial workflows, and user needs to define clear objectives and practical scope before writing code.",
  },
  {
    step: "02",
    title: "Architecture & Product Design",
    description:
      "Our engineers and designers craft clean system architectures, integration blueprints, and intuitive interfaces engineered for clarity and scale.",
  },
  {
    step: "03",
    title: "Disciplined Engineering & Integration",
    description:
      "We build with modern TypeScript, cloud-ready infrastructure, automated quality checks, and secure APIs that connect cleanly into your ecosystem.",
  },
  {
    step: "04",
    title: "Deployment, Monitoring & Evolution",
    description:
      "Launch is the beginning. We provide structured onboarding, system monitoring, performance tuning, and ongoing support as your organisation grows.",
  },
];
