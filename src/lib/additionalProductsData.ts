import type { ProductAccess, ProductItem } from "./productsData";

type Extension = {
  name: string;
  description: string;
  access?: Exclude<ProductAccess, "contact">;
  comingSoon?: boolean;
  platforms?: ProductItem["platforms"];
};

const extensionBenefits: Record<string, string> = {
  "Mobile Store App": "Reach returning customers on their phones and make browsing, ordering, and updates easier.",
  Marketplace: "Run a multi-vendor storefront while keeping each seller’s orders and fulfilment organized.",
  Commerce: "Give customers a clear path from product discovery through checkout and order updates.",
  "Invitation Cards": "Make guest entry easier to manage and reduce manual invitation checks at the event.",
  "Plan It Yourself": "Let hosts manage their own event details and reduce the back-and-forth with your team.",
  "Occasion Page": "Give guests one shareable place to find the event details they need before they arrive.",
  Circles: "Share updates with the right groups without exposing private event content to everyone.",
  "Memories Wall": "Bring guest photos and messages together so hosts can revisit them after the event.",
  Occasions: "Keep event schedules, guest lists, and replies together instead of across separate tools.",
  "Gift Lists": "Help guests choose available gifts and help hosts avoid duplicate purchases.",
  "Services and Projects": "Keep service pages and project content consistent across the website without repeated edits.",
  "Website Editor": "Give your team control over routine website updates without waiting for a developer.",
  Guides: "Help customers find answers themselves and reduce repeated support questions.",
  Members: "Offer member-only content and manage access from one place.",
  "Abandoned Cart Recovery": "Bring interested shoppers back to unfinished orders with a direct return link.",
  "Loyalty Points": "Encourage repeat purchases by giving customers a clear reward for continued shopping.",
  "Product Reviews": "Build buyer confidence with first-hand feedback and product photos on item pages.",
  "Promotions & Gifts": "Run planned offers without manually adjusting each product or order.",
  "Cash on Delivery": "Offer a familiar payment option while setting practical limits and verification rules.",
  "Network International": "Give UAE customers a local card-payment route through a regional gateway.",
  Razorpay: "Support common Indian payment methods through one checkout integration.",
  Stripe: "Accept major cards and supported mobile wallets through a familiar global payment provider.",
  Tabby: "Let eligible customers split a purchase into instalments at checkout.",
  Tamara: "Offer eligible shoppers instalment payments in Saudi Arabia and the UAE.",
  "Tap Payments": "Support regional payment methods from one gateway across multiple markets.",
  Telr: "Add hosted card checkout without handling card details on your own site.",
  "UPI QR": "Support QR-based UPI payments and give staff a clear step to verify payment before fulfilment.",
  "Address Lookup": "Reduce address-entry mistakes and make checkout faster for customers.",
  Aramex: "Create and track shipments from the order workflow instead of re-entering delivery details.",
  "Order Tracking Page": "Reduce delivery-status enquiries with a branded page customers can check themselves.",
  Quiqup: "Offer local same-day delivery in supported Dubai and Abu Dhabi areas.",
  Shiprocket: "Connect an Indian store to multiple courier services through one shipping workflow.",
  "SMSA Express": "Manage SMSA labels and shipment updates alongside the related store orders.",
  SMS: "Keep customers informed about order progress with concise text updates.",
  "Email Sending": "Send store email through a delivery service your business already manages.",
  WhatsApp: "Use a familiar channel for order updates, COD checks, and customer conversations.",
  "Connected Sign-in": "Make account access quicker while relying on customers’ existing Google or Apple sign-in.",
  Akismet: "Spend less time reviewing spam submissions and keep genuine customer messages visible.",
  "Breached Password Check": "Reduce account risk by preventing staff from using passwords exposed in known breaches.",
  Cloudflare: "Add an edge security layer and traffic controls in front of the storefront.",
  "Cloudflare Turnstile": "Protect forms from automated submissions while keeping the verification step lightweight.",
  "Google Web Risk": "Check whether a domain is flagged as unsafe before customers are sent to it.",
  "Have I Been Pwned": "Help your team identify exposed email accounts and respond sooner to credential risks.",
  VirusTotal: "Check domain reputation against multiple security sources before trust issues affect visitors.",
  Assistant: "Get help with Prostack features and routine admin questions without leaving the workspace.",
  PhotoRoom: "Prepare cleaner product images faster without relying on a separate manual editing step.",
  "AI Writer & Translator": "Speed up first drafts and Arabic translations while keeping final copy under team review.",
  "Store Concierge": "Help shoppers find relevant products and answers without waiting for a staff reply.",
  "Odoo Connector": "Avoid duplicate order, product, and stock updates between Prostack and Odoo.",
  "Orbit Task Capture": "Turn a reported website issue into an actionable Orbit task with its context attached.",
  "Liquid Theme DevTools": "Find theme structure and rendering issues faster while developing Prostack or Shopify storefronts.",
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
      why: extensionBenefits[name],
      logo: `/assets/images/products/extensions/refined/${slug}.png`,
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
