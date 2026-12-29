import { ADDITIONAL_PRODUCTS, prostackExtensionUrl } from "./additionalProductsData";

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
  isNew?: boolean;
  category: string;
  tags?: string[];
  platforms?: ("PC app" | "Mobile app" | "Web app")[];
  tagline?: string;
  description: string;
  overview?: string;
  idealFor?: string[];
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
  extensionUrl?: string;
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
    category: "Web Development Platform",
    tags: ["COMMERCE", "HEADLESS CMS", "INFRASTRUCTURE"],
    tagline: "Build a website and run an online store",
    description: "Prostack is an all-in-one platform to build your business website and run an online store from a single place. You can design pages, list products, accept payments, and track customer orders without needing technical skills or extra plugins.",
    overview: "Instead of juggling separate tools for your website, shopping cart, inventory, and SEO, Prostack puts everything under one roof. Non-technical teams can drag and drop ready-made sections to build pages, while developers can open the built-in code editor to customize every detail. You can run multiple stores from one dashboard with local currencies, tax invoices, 37 languages, and regional payment methods like Stripe, Razorpay, Tabby, Tap, UPI, and cash on delivery.",
    idealFor: ["Retail brands & online stores", "Multi-store & GCC businesses", "Agencies & developers"],
    developer: {
      name: "Arkanet Software Team",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/prostack-logo-navy.png",
    previewImage: "/assets/images/products/prostack-card.webp?v=8",
    screenshots: [
      "/assets/images/products/prostack-live-2-dashboard.webp",
      "/assets/images/products/prostack-live-3-themes.webp",
      "/assets/images/products/prostack-live-4-builder.webp",
      "/assets/images/products/prostack-tablet.webp",
      "/assets/images/products/prostack-phone.webp",
      "/assets/images/products/prostack-live-1-landing.webp",
      "/assets/images/products/prostack-live-5-features.webp",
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
    description: "Orbit brings team messages, Outlook email, and task boards into one simple workspace. Instead of switching between chat apps, inboxes, and spreadsheets, everyone can see what needs to be done and who owns the next step.",
    overview: "In most teams, important decisions get buried across WhatsApp, email threads, and separate to-do lists. Orbit connects your Microsoft Outlook inbox directly with team chat channels and visual Kanban boards so any email or message can turn into a tracked task. Managers can follow sprint progress at a glance, and clients can log into a dedicated space to review deliverables and give sign-off.",
    idealFor: ["Growing teams & agencies", "Project managers", "Client-facing service businesses"],
    developer: {
      name: "Arkanet Enterprise Pod",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/products/extensions/refined/orbit-task-capture.png",
    previewImage: "/assets/images/products/orbit-card.webp?v=7",
    screenshots: [
      "/assets/images/products/orbit-showcase.webp",
      "/assets/images/products/orbit-1-dashboard.png",
      "/assets/images/products/orbit-2-tasks.png",
      "/assets/images/products/orbit-3-task-detail.png",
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
    description: "NeuralDesk AI lets your staff ask questions about company manuals, contracts, and policies in plain everyday language. Instead of digging through folders or PDFs, they get a clear answer in seconds.",
    overview: "Every answer includes a direct link to the exact page and paragraph it came from, so your team can verify the source right away. Department heads can control which documents each employee is allowed to search, and the entire system can be hosted inside your own private cloud or company servers so sensitive files never leave your control.",
    idealFor: ["HR, legal & operations teams", "Customer support desks", "Enterprises with large document libraries"],
    developer: {
      name: "Arkanet AI Research Labs",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/products/neuraldesk-icon.svg",
    previewImage: "/assets/images/products/neuraldesk-card.webp?v=7",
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
    description: "Cloud Zero-Trust Gateway acts like a smart security checkpoint in front of your company's online apps. It checks who is signing in and whether they have permission before letting any traffic through.",
    overview: "Rather than leaving internal dashboards and APIs exposed to the public internet, administrators connect their company sign-in (such as Google Workspace, Microsoft Azure AD, or Okta) and set simple role-based rules. It automatically handles SSL certificates, blocks suspicious traffic spikes, and keeps clear activity logs so IT teams can spot unusual logins immediately.",
    idealFor: ["IT & security teams", "Companies with remote staff", "SaaS & cloud-hosted businesses"],
    developer: {
      name: "Arkanet Cloud Ops",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/products/zero-trust-gateway-icon.svg",
    previewImage: "/assets/images/products/zero-trust-gateway-card.webp?v=7",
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
    description: "DevStream CI/CD automates the steps between a developer writing code and publishing an update to your live app. Every proposed change gets a temporary preview link so the team can test it before users see it.",
    overview: "Normally, releasing software updates takes manual setup and risks breaking the live site. DevStream automatically builds and tests each update, gives product managers a live preview URL to approve, and deploys with zero downtime. If anything looks wrong after launch, the team can switch back to the previous working version in one click.",
    idealFor: ["Software engineering teams", "Product managers reviewing updates", "Fast-shipping startups"],
    developer: {
      name: "Arkanet Tooling Pod",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/products/devstream-icon.svg",
    previewImage: "/assets/images/products/devstream-card.webp?v=7",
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
    description: "Metrics Studio shows how visitors move through your website, from browsing to checkout, alongside page load speeds and technical errors. It helps you understand why sales drop and fix what's slowing customers down.",
    overview: "When orders dip, business owners often don't know if it's a marketing issue or a broken checkout button. Metrics Studio connects real-time visitor behavior with site performance in one clear dashboard. You can spot exactly where shoppers leave, get instant Slack or WhatsApp alerts when conversions drop, and export clean PDF reports for your team.",
    idealFor: ["E-commerce founders", "Growth & marketing teams", "Product & engineering leads"],
    developer: {
      name: "Arkanet Data Engine Pod",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/products/metrics-studio-icon.svg",
    previewImage: "/assets/images/products/metrics-studio-card.webp?v=7",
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
    description: "Validator CLI is a free tool that scans your website for slow-loading pages, broken links, missing Google search tags, and accessibility issues, giving you a clear checklist to fix before going live.",
    overview: "Even a small mistake like a missing page title or heavy image can hurt your Google ranking and drive away mobile visitors. Developers can run Validator CLI with a single command from their terminal or add it to their automated release checks. It scores your site against Google's Core Web Vitals and accessibility standards and outputs an easy-to-read report.",
    idealFor: ["Web developers & agencies", "SEO & QA specialists", "Teams launching new websites"],
    developer: {
      name: "Arkanet Open Source Pod",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/products/validator-cli-icon.svg",
    previewImage: "/assets/images/products/validator-cli-showcase.webp?v=7",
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
    extensionUrl: prostackExtensionUrl("liquid-devtools"),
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
    description: "GitAudit Secret Scanner is a free security tool that checks your code for accidentally pasted passwords, API keys, and private tokens before they ever get uploaded to GitHub or shared repositories.",
    overview: "One leaked API key in a code commit can expose company servers or customer data. GitAudit runs 100% offline on the developer's own computer, scanning both new changes and past commit history across 600+ token formats, and blocks risky commits before they happen, without sending your source code anywhere.",
    idealFor: ["Software developers", "Security & DevOps teams", "Open-source maintainers"],
    developer: {
      name: "Arkanet Security Engineering",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    },
    logo: "/assets/images/products/gitaudit-icon.svg",
    previewImage: "/assets/images/products/gitaudit-card.webp?v=7",
    screenshots: [
      "/assets/images/products/gitaudit-showcase.webp",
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
