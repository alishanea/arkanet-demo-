import { ADDITIONAL_PRODUCTS } from "./additionalProductsData";

export type ProductPricingType = "free" | "premium" | "inquiry";
export type ProductType = "software" | "app" | "extension";
export type ProductAccess = "included" | "paid" | "provider" | "contact";

export interface ProductItem {
  id: string;
  name: string;
  type: ProductType;
  badge?: string;
  pricingType: ProductPricingType;
  access?: ProductAccess;
  comingSoon?: boolean;
  category: string;
  tags?: string[];
  platforms?: ("PC app" | "Mobile app" | "Web app")[];
  tagline?: string;
  description: string;
  why?: string;
  worksWith?: string[];
  developer?: {
    name: string;
    avatar: string;
  };
  logo?: string;
  previewImage?: string;
  screenshots?: string[];
  features?: string[];
  liveUrl?: string;
  purchaseUrl?: string;
  downloadUrl?: string;
  docsUrl?: string;
  techStack?: string[];
  stats?: {
    stat1: { label: string; value: string };
    stat2: { label: string; value: string };
  };
}

const EXISTING_PRODUCTS: ProductItem[] = [
  {
    id: "prostack",
    name: "Prostack",
    type: "software",
    platforms: ["Web app"],
    badge: "FLAGSHIP PLATFORM",
    pricingType: "premium",
    category: "E-Commerce",
    tags: ["COMMERCE", "HEADLESS CMS", "INFRASTRUCTURE"],
    tagline: "Build a website and run an online store",
    description: "Prostack gives you one place to design pages, manage inventory and follow orders across multiple stores. Arrange sections in the visual editor or edit the Liquid templates for a custom layout. Each store can use its own currency, tax settings and checkout options.",
    developer: {
      name: "Arkanet Software Team",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/prostack-logo-navy.png",
    previewImage: "/assets/images/products/prostack-showcase.webp",
    screenshots: [
      "/assets/images/products/prostack-showcase.webp",
      "/assets/images/products/prostack-1-landing.jpg",
      "/assets/images/products/prostack-2-dashboard.png",
      "/assets/images/products/prostack-3-add-site.png",
      "/assets/images/products/prostack-4-theme-setup.png",
      "/assets/images/products/prostack-5-billing.png",
    ],
    features: [
      "Liquid OS 2.0 theme engine with modular drag-and-drop page assembly",
      "Multi-store localized inventory, tax, and automated GCC currency checkout",
      "Sub-second Cloudflare edge page delivery with automated 95+ Core Web Vitals",
      "Zero arbitrary transaction fees or fragile third-party plugin conflicts",
      "Unified REST, GraphQL and webhook developer APIs for ERP integrations",
    ],
    liveUrl: "https://prostack.arkanet.ae/",
    purchaseUrl: "https://prostack.arkanet.ae/",
    docsUrl: "https://prostack.arkanet.ae/",
    techStack: ["Next.js 15", "Liquid OS 2.0", "Cloudflare Edge", "GraphQL", "Tailwind CSS"],
    stats: {
      stat1: { label: "Edge Speed", value: "< 420ms" },
      stat2: { label: "Uptime SLA", value: "99.99%" },
    },
  },
  {
    id: "orbit",
    name: "Orbit by Arkanet",
    type: "app",
    platforms: ["Mobile app", "Web app"],
    badge: "POPULAR SUITE",
    pricingType: "premium",
    category: "Team Workspace",
    tags: ["COLLABORATION", "MESSAGING", "TASK MANAGEMENT"],
    tagline: "Keep project conversations and tasks together",
    description: "Orbit brings team messages, Outlook email and task boards into one workspace. A project manager can review a discussion, check who owns the next task and follow its progress through a sprint. Clients can review work and give approval in a dedicated space.",
    developer: {
      name: "Arkanet Enterprise Pod",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/products/extensions/refined/orbit-task-capture.png",
    previewImage: "/assets/images/products/orbit-showcase.webp",
    screenshots: [
      "/assets/images/products/orbit-showcase.webp",
      "/assets/images/products/orbit-1-dashboard.png",
      "/assets/images/products/orbit-2-tasks.png",
      "/assets/images/products/orbit-3-task-detail.png",
      "/assets/images/products/orbit-4-messages.png",
      "/assets/images/products/orbit-5-mail.png",
      "/assets/images/products/orbit-6-reviews.png",
      "/assets/images/products/orbit-7-analytics.png",
    ],
    features: [
      "Real-time team messaging channels, direct messages & threaded discussions",
      "Native Microsoft Outlook 365 and Exchange bi-directional mail integration",
      "Grouped Kanban task boards with customizable sprint workflows",
      "Client approval workspaces for frictionless deliverable sign-offs",
      "End-to-end audit logging, file encryption & role-based access matrices",
    ],
    liveUrl: "https://orbit.arkanet.ae/",
    purchaseUrl: "https://orbit.arkanet.ae/",
    docsUrl: "https://orbit.arkanet.ae/",
    techStack: ["React 19", "TypeScript", "WebSockets", "Outlook API", "Tailwind CSS"],
    stats: {
      stat1: { label: "Team Velocity", value: "+46%" },
      stat2: { label: "Context Switching", value: "0" },
    },
  },
  {
    id: "neuraldesk-ai",
    name: "NeuralDesk AI",
    type: "software",
    badge: "ENTERPRISE AI",
    pricingType: "premium",
    category: "Applied AI",
    tags: ["ENTERPRISE AI", "KNOWLEDGE BASE", "RAG"],
    tagline: "Find answers in company documents",
    description: "NeuralDesk AI lets employees ask questions about manuals, contracts and business records in everyday language. Each answer links to the relevant passages so the reader can check the source. Departments can limit which records people can search, and the system can run on your own infrastructure.",
    developer: {
      name: "Arkanet AI Research Labs",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/arkanet-icon.png",
    previewImage: "/assets/images/products/neuraldesk-showcase.webp",
    screenshots: ["/assets/images/products/neuraldesk-showcase.webp"],
    features: [
      "Semantic hybrid vector search across multi-format documents (PDF, Excel, SQL)",
      "Instant citations linking every answer to exact highlighted source paragraphs",
      "Granular departmental access controls ensuring confidential data boundaries",
      "Deployable inside private corporate VPCs or on-premises Kubernetes clusters",
    ],
    liveUrl: "https://orbit.arkanet.ae/",
    purchaseUrl: "https://orbit.arkanet.ae/",
    techStack: ["Python", "FastAPI", "pgvector", "LangChain", "Docker", "Next.js"],
    stats: {
      stat1: { label: "Citation Accuracy", value: "99.8%" },
      stat2: { label: "Ticket Deflection", value: "-84%" },
    },
  },
  {
    id: "arkcloud-gateway",
    name: "Cloud Zero-Trust Gateway",
    type: "software",
    badge: "SECURITY",
    pricingType: "premium",
    category: "Security & Cloud",
    tags: ["ZERO TRUST", "API GATEWAY", "INFRASTRUCTURE"],
    tagline: "Manage access to cloud applications",
    description: "Cloud Zero-Trust Gateway checks who is requesting access before passing traffic to your applications. Administrators can connect the company sign-in system, assign permissions by role and set traffic limits across cloud environments. Activity logs help the team review access decisions and investigate unusual traffic.",
    developer: {
      name: "Arkanet Cloud Ops",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/arkanet-icon-dark.png",
    previewImage: "/assets/images/products/zero-trust-gateway-showcase.webp",
    screenshots: [
      "/assets/images/products/zero-trust-gateway-showcase.webp",
    ],
    features: [
      "Automated SSL termination, certificate rotations, and DDoS mitigation",
      "Role-based Single Sign-On (SSO) with Okta, Google Workspace, and Azure AD",
      "Distributed rate limiting and token bucket protection across global edge nodes",
      "Real-time audit log streaming to Datadog, Splunk, and AWS CloudWatch",
    ],
    liveUrl: "https://prostack.arkanet.ae/",
    purchaseUrl: "https://prostack.arkanet.ae/",
    techStack: ["Go", "Envoy", "eBPF", "Kubernetes", "Prometheus"],
    stats: {
      stat1: { label: "Latency Added", value: "< 1.4ms" },
      stat2: { label: "Uptime SLA", value: "99.999%" },
    },
  },
  {
    id: "devstream-cicd",
    name: "DevStream CI/CD",
    type: "software",
    badge: "DEV TOOLS",
    pricingType: "premium",
    category: "Developer Tools",
    tags: ["CI/CD", "AUTOMATION", "GITOPS"],
    tagline: "Take code changes from review to release",
    description: "DevStream automates the steps between submitting code and releasing an application. Each proposed change gets a temporary preview where the team can review it before deployment. Once approved, the team can release the new version and switch back to the previous one if a problem appears.",
    developer: {
      name: "Arkanet Tooling Pod",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/arkanet-icon-clean.png",
    previewImage: "/assets/images/products/devstream-showcase.webp",
    screenshots: [
      "/assets/images/products/devstream-showcase.webp",
    ],
    features: [
      "Sub-2-minute container builds with smart layer caching and dependency hashing",
      "Ephemeral pull-request preview environments generated on every commit",
      "Zero-downtime blue/green deployments with automatic health-check rollbacks",
      "Seamless integrations with GitHub, GitLab, Docker Hub, and AWS ECR",
    ],
    liveUrl: "https://prostack.arkanet.ae/",
    purchaseUrl: "https://prostack.arkanet.ae/",
    techStack: ["Rust", "Docker", "Kubernetes", "Webhooks", "GitHub API"],
    stats: {
      stat1: { label: "Build Speed Gain", value: "3.8x" },
      stat2: { label: "Deploy Time", value: "< 90s" },
    },
  },
  {
    id: "arkmetrics-studio",
    name: "Metrics Studio",
    type: "app",
    platforms: ["Web app"],
    badge: "ANALYTICS",
    pricingType: "premium",
    category: "Analytics",
    tags: ["ANALYTICS", "STREAMING", "TELEMETRY"],
    tagline: "See how site performance affects sales",
    description: "Metrics Studio shows how visitors move from browsing to checkout alongside page response times and errors. If purchases drop, you can compare the affected step with technical issues during the same period. Set alerts for changes in conversion and share a PDF report with your team.",
    developer: {
      name: "Arkanet Data Engine Pod",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/arkanet-icon.png",
    previewImage: "/assets/images/products/metrics-studio-showcase.webp",
    screenshots: [
      "/assets/images/products/metrics-studio-showcase.webp",
    ],
    features: [
      "Real-time event streaming pipeline processing up to 100,000 events/sec",
      "No-code visual query builder with instant export to executive PDF dashboards",
      "Automated alerting via Slack, WhatsApp, and PagerDuty on conversion drops",
      "Privacy-first GDPR & CCPA compliance with automatic IP anonymization",
    ],
    liveUrl: "https://prostack.arkanet.ae/",
    purchaseUrl: "https://prostack.arkanet.ae/",
    techStack: ["ClickHouse", "Kafka", "TypeScript", "Next.js", "Tailwind CSS"],
    stats: {
      stat1: { label: "Query Speed", value: "< 45ms" },
      stat2: { label: "Throughput", value: "100k evt/s" },
    },
  },
  {
    id: "ark-validator-cli",
    name: "Validator CLI",
    type: "software",
    badge: "FREE & OPEN SOURCE",
    pricingType: "free",
    category: "Developer Tools",
    tags: ["OPEN SOURCE", "CLI", "CORE WEB VITALS", "SEO"],
    tagline: "Check website quality before publishing",
    description: "Validator CLI checks a website for slow loading, layout shifts, broken links, missing search metadata and accessibility issues. Developers can run it from a terminal during development or include it in the release process. The report gives the team a list of issues to review before publishing.",
    developer: {
      name: "Arkanet Open Source Pod",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/arkanet-icon-dark.png",
    previewImage: "/assets/images/products/validator-cli-showcase.webp",
    screenshots: [
      "/assets/images/products/validator-cli-showcase.webp",
    ],
    features: [
      "One-command terminal audit: npx @arkanet/validator https://yoursite.com",
      "Calculates accurate LCP, CLS, INP, and TTFB scores against Google thresholds",
      "Detects accessibility WCAG 2.1 AA violations and missing ARIA attributes",
      "Generates lightweight markdown and JSON reports for GitHub Actions CI/CD",
    ],
    liveUrl: "https://github.com",
    downloadUrl: "https://github.com",
    purchaseUrl: "https://github.com",
    docsUrl: "https://github.com",
    techStack: ["Node.js", "TypeScript", "Puppeteer", "Lighthouse Core"],
    stats: {
      stat1: { label: "Audit Time", value: "< 12s" },
      stat2: { label: "Check Rules", value: "120+" },
    },
  },
  {
    id: "liquid-devtools",
    name: "Liquid Theme DevTools",
    type: "extension",
    worksWith: ["Prostack", "Shopify"],
    badge: "FREE EXTENSION",
    pricingType: "free",
    category: "Developer Tools",
    tags: ["BROWSER EXTENSION", "SHOPIFY", "LIQUID", "DEV TOOLS"],
    tagline: "Browser Inspector & Live Reloader for Shopify & Liquid Developers",
    description: "Official browser extension that inspects Liquid schema tags, highlights nested section variables, and enables instant hot-module reload for local Shopify and Prostack themes.",
    developer: {
      name: "Arkanet Tooling Pod",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/arkanet-icon-clean.png",
    previewImage: "/assets/images/products/liquid-devtools-showcase.webp",
    screenshots: [
      "/assets/images/products/liquid-devtools-showcase.webp",
      "/assets/images/products/liquid-devtools-preview.png",
      "/assets/images/products/liquid-devtools-schema-hud.png",
      "/assets/images/products/liquid-devtools-inspector.png",
    ],
    features: [
      "Inspect nested Liquid templates, section drops, and schema settings live in browser",
      "Instant WebSocket hot-reload without clearing browser cookies or session state",
      "Detects rendering bottlenecks and un-cached Liquid collection loops",
      "Available for Google Chrome, Brave, and Microsoft Edge",
    ],
    liveUrl: "https://prostack.arkanet.ae/",
    downloadUrl: "https://prostack.arkanet.ae/",
    purchaseUrl: "https://prostack.arkanet.ae/",
    docsUrl: "https://prostack.arkanet.ae/",
    techStack: ["TypeScript", "Chrome Extensions API", "Liquid Syntax Parser"],
    stats: {
      stat1: { label: "Reload Speed", value: "< 150ms" },
      stat2: { label: "Active Devs", value: "8.9k+" },
    },
  },
  {
    id: "gitaudit-scanner",
    name: "GitAudit Secret Scanner",
    type: "software",
    badge: "FREE SECURITY UTILITY",
    pricingType: "free",
    category: "Security & Cloud",
    tags: ["SECURITY", "GIT", "OPEN SOURCE", "DEV TOOLS"],
    tagline: "Catch exposed credentials before committing code",
    description: "GitAudit checks local code changes for sensitive information such as private keys, passwords and API tokens. It can flag a problem before a commit and review earlier changes across branches. Scans run locally so your source code stays on your machine.",
    developer: {
      name: "Arkanet Security Engineering",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/arkanet-icon-clean.png",
    previewImage: "/assets/images/products/gitaudit-showcase.webp",
    screenshots: [
      "/assets/images/products/gitaudit-showcase.webp",
      "/assets/images/capabilities/cse-ide-terminal.png",
    ],
    features: [
      "Scans 600+ token formats with active cryptographic checksum verification",
      "Pre-commit hook installation with zero false-alarm development interruptions",
      "Deep historical git commit back-scanning across all branches and tags",
      "Zero telemetry collection, runs entirely offline on developer machines",
    ],
    liveUrl: "https://github.com",
    downloadUrl: "https://github.com",
    purchaseUrl: "https://github.com",
    docsUrl: "https://github.com",
    techStack: ["Go", "Git Hooks", "Docker", "Regex AST Engine"],
    stats: {
      stat1: { label: "Scan Speed", value: "12k commits/s" },
      stat2: { label: "Accuracy", value: "99.9%" },
    },
  },
];

export const PRODUCTS_DATA = [
  ...EXISTING_PRODUCTS.filter((product) => product.type !== "extension"),
  ...ADDITIONAL_PRODUCTS,
  ...EXISTING_PRODUCTS.filter((product) => product.type === "extension"),
];
