import type { ProductAccess, ProductItem } from "./productsData";

type Extension = {
  name: string;
  description: string;
  access?: Exclude<ProductAccess, "contact">;
  comingSoon?: boolean;
  platforms?: ProductItem["platforms"];
};

const extensionGroups: ReadonlyArray<{ category: string; items: Extension[] }> = [
  {
    category: "Selling",
    items: [
      { name: "Mobile Store App", description: "Give shoppers an iOS and Android app for your Prostack store.", access: "paid", platforms: ["Mobile app"] },
      { name: "Marketplace", description: "Let multiple vendors sell through one storefront and checkout, with orders split by vendor.", access: "paid" },
      { name: "Commerce", description: "Add products, collections, a cart, checkout and order management to your site." },
      { name: "Invitation Cards", description: "Create print-ready invitations with a unique code for each guest." },
      { name: "Plan It Yourself", description: "Let families set up and manage an occasion from their own account." },
      { name: "Occasion Page", description: "Give each occasion a shareable page with its own address." },
      { name: "Circles", description: "Share selected photographs and event details with specific groups." },
      { name: "Memories Wall", description: "Give guests a shared space to post photographs and messages." },
      { name: "Occasions", description: "Manage the events, guest lists and replies for an occasion." },
      { name: "Gift Lists", description: "Share a gift list with guests and track items already purchased." },
    ],
  },
  {
    category: "Marketing",
    items: [
      { name: "Services and Projects", description: "Manage service listings, project pages and homepage images as reusable site content." },
      { name: "Website Editor", description: "Let your team update site copy, projects, images, blog posts and enquiries." },
      { name: "Guides", description: "Publish a structured help centre or manual with navigation and article feedback." },
      { name: "Members", description: "Set up membership levels and restrict pages and posts to the right members." },
      { name: "Abandoned Cart Recovery", description: "Send email or WhatsApp reminders with a link to restore an abandoned cart." },
      { name: "Loyalty Points", description: "Reward shoppers with points they can redeem at checkout.", comingSoon: true },
      { name: "Product Reviews", description: "Collect verified buyer reviews with photos and support rich search results." },
      { name: "Promotions & Gifts", description: "Create automatic discounts, free-gift offers, spend-tier vouchers and site announcements." },
    ],
  },
  {
    category: "Payments",
    items: [
      { name: "Cash on Delivery", description: "Offer COD with configurable fees, order limits, country rules and optional verification." },
      { name: "Network International", description: "Offer card payments through the N-Genius gateway for UAE banks.", comingSoon: true },
      { name: "Razorpay", description: "Accept UPI, cards, net banking and wallets in India." },
      { name: "Stripe", description: "Accept cards, Apple Pay and Google Pay using Stripe’s secure payment fields." },
      { name: "Tabby", description: "Offer eligible shoppers Tabby pay-in-four instalments and show messaging on product pages." },
      { name: "Tamara", description: "Offer split payments through Tamara in Saudi Arabia and the UAE.", comingSoon: true },
      { name: "Tap Payments", description: "Accept regional payment methods including mada, KNET and Benefit." },
      { name: "Telr", description: "Use Telr’s hosted checkout to accept card payments.", comingSoon: true },
      { name: "UPI QR", description: "Show a UPI QR code at checkout and let staff confirm payment before processing orders." },
    ],
  },
  {
    category: "Shipping",
    items: [
      { name: "Address Lookup", description: "Let shoppers choose a suggested address instead of typing it manually." },
      { name: "Aramex", description: "Connect Aramex waybills to store orders and keep shipment statuses in sync." },
      { name: "Order Tracking Page", description: "Give customers a branded tracking page for multiple couriers, powered by 17TRACK." },
      { name: "Quiqup", description: "Connect same-day delivery services in Dubai and Abu Dhabi.", comingSoon: true },
      { name: "Shiprocket", description: "Connect Indian couriers through one Shiprocket account.", comingSoon: true },
      { name: "SMSA Express", description: "Book, label and track SMSA shipments from the order screen." },
    ],
  },
  {
    category: "Messaging",
    items: [
      { name: "SMS", description: "Send text messages for order and delivery updates." },
      { name: "Email Sending", description: "Send branded order, shipping and account emails through your own SMTP service or Microsoft 365." },
      { name: "WhatsApp", description: "Send order and dispatch updates, support COD verification and add a WhatsApp chat button." },
    ],
  },
  {
    category: "Security & Firewall",
    items: [
      { name: "Connected Sign-in", description: "Let shoppers and staff sign in with their Google or Apple accounts." },
      { name: "Akismet", description: "Filter spam from comments, reviews and enquiry forms.", comingSoon: true },
      { name: "Breached Password Check", description: "Prevent staff from choosing passwords found in known breaches.", comingSoon: true },
      { name: "Cloudflare", description: "Add edge protection for site traffic, bot challenges and HTTPS." },
      { name: "Cloudflare Turnstile", description: "Protect sign-in, contact and review forms from bots." },
      { name: "Google Web Risk", description: "Check whether Google identifies your site as unsafe.", comingSoon: true },
      { name: "Have I Been Pwned", description: "Check whether team email addresses appear in newly reported breaches.", comingSoon: true },
      { name: "VirusTotal", description: "Check your domain against reputation and blocklist sources.", comingSoon: true },
    ],
  },
  {
    category: "AI",
    items: [
      { name: "Assistant", description: "Ask questions about Prostack and your site, and get help with admin work.", access: "provider" },
      { name: "PhotoRoom", description: "Remove backgrounds from product photos and replace them with a clean backdrop.", access: "provider" },
      { name: "AI Writer & Translator", description: "Draft product copy, SEO titles and alt text, and translate English copy into Arabic for review.", access: "provider" },
      { name: "Store Concierge", description: "Help shoppers explore your catalogue and get answers in their own language.", access: "provider", comingSoon: true },
    ],
  },
  {
    category: "ERP",
    items: [
      { name: "Odoo Connector", description: "Sync stock, products and orders between Prostack and Odoo.", access: "paid", comingSoon: true },
    ],
  },
  {
    category: "Operations",
    items: [
      { name: "Orbit Task Capture", description: "Turn a site issue into an Orbit task with the page, issue and next step already included." },
    ],
  },
];

const prostackExtensions: ProductItem[] = extensionGroups.flatMap(({ category, items }) =>
  items.map(({ name, description, access = "included", comingSoon, platforms }) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    return {
      id: `prostack-${slug}`,
      name,
      type: "extension",
      pricingType: access === "included" ? "free" : "premium",
      access,
      comingSoon,
      platforms: platforms ?? ["Web app"],
      category,
      description,
      logo: `/assets/images/products/extensions/${slug}.webp`,
      worksWith: category === "ERP" ? ["Prostack", "Odoo"] : name === "Orbit Task Capture" ? ["Prostack", "Orbit"] : ["Prostack"],
    };
  }),
);

const standaloneProducts: ProductItem[] = [
  {
    id: "arkanet-hotel-suite",
    name: "Arkanet Hotel Suite",
    type: "software",
    pricingType: "premium",
    access: "contact",
    category: "Hospitality",
    platforms: ["PC app", "Mobile app"],
    tagline: "Hotel booking, billing and accounting",
    description: "Run bookings, front-desk operations, GST billing and accounting in an offline-first hotel suite. Sync your devices and back up data through your own Google Drive.",
    logo: "/assets/images/products/hotel-suite-icon.webp",
    previewImage: "/assets/images/products/hotel-suite-cover.webp",
    features: [
      "Room calendars, check-in and check-out, and guest history",
      "GST invoices, receipts, expenses and accounting reports",
      "Housekeeping, room service and guest WhatsApp messages",
      "Offline operation, Google Drive sync and encrypted backups",
    ],
    techStack: ["Windows", "macOS", "Android", "Google Drive"],
  },
  {
    id: "fin-book",
    name: "FIN BOOK",
    type: "software",
    pricingType: "premium",
    access: "contact",
    category: "Finance",
    platforms: ["PC app"],
    tagline: "Offline software for the finance counter",
    description: "Manage gold loans, foreign exchange, money transfers and insurance from a single offline counter application, with receipts, accounts and profit reports.",
    logo: "/assets/images/products/fin-book-icon.webp",
    previewImage: "/assets/images/products/fin-book-dashboard.webp",
    screenshots: [
      "/assets/images/products/fin-book-dashboard.webp",
      "/assets/images/products/fin-book-loans.webp",
    ],
    features: [
      "Gold appraisal, loan schemes, repayments and collateral custody",
      "Foreign currency, money transfers and insurance in one customer record",
      "Receipts, expenses, cash and bank accounts, and profit reporting",
      "Offline operation with local storage and optional Google Drive sync",
    ],
  },
  {
    id: "solgen",
    name: "SolGen",
    type: "app",
    pricingType: "premium",
    access: "contact",
    category: "Solar & Energy",
    platforms: ["PC app", "Mobile app"],
    tagline: "Solar proposal generator for installers",
    description: "Create branded solar quotations with system specifications, commercial terms and an electricity bill comparison. Work offline on site and share proposals as PDFs.",
    logo: "/assets/images/products/solgen-icon.webp",
    previewImage: "/assets/images/products/solgen-quotation.webp",
    features: [
      "Branded multipage proposals with technical and commercial sections",
      "Electricity bill comparisons based on the customer’s usage",
      "Compare up to three system configurations in one quotation",
      "Offline access and shared quotation history through Google Drive",
    ],
    techStack: ["Windows", "macOS", "Android", "Google Drive"],
  },
  {
    id: "arkanet-creative-studio",
    name: "Arkanet Creative Studio",
    type: "app",
    pricingType: "inquiry",
    access: "contact",
    category: "Design & Creative",
    platforms: ["PC app"],
    tagline: "Creative tools for product imagery",
    description: "A desktop studio for generating visuals, placing products into compositions and preparing assets with Cut and Trace tools.",
    logo: "/assets/images/products/creative-studio-logo.svg",
    previewImage: "/assets/images/products/creative-studio.webp",
    features: ["Generate visuals", "Place products in compositions", "Cut and trace artwork"],
  },
];

export const ADDITIONAL_PRODUCTS = [...standaloneProducts, ...prostackExtensions];
