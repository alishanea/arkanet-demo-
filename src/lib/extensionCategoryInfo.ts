export const EXTENSION_CATEGORY_INFO: Record<string, { title: string; summary: string }> = {
  Selling: {
    title: "Store & Commerce",
    summary: "Add the store, checkout and occasion tools customers need to browse, buy and participate.",
  },
  "Store & Commerce": {
    title: "Store & Commerce",
    summary: "Add the store, checkout and occasion tools customers need to browse, buy and participate.",
  },
  Marketing: {
    title: "Marketing",
    summary: "Keep content current, help customers discover products, and encourage return visits.",
  },
  Payments: {
    title: "Payments",
    summary: "Offer familiar payment methods at checkout so customers can pay with confidence.",
  },
  Shipping: {
    title: "Shipping",
    summary: "Reduce address and fulfilment work while keeping customers informed about delivery.",
  },
  Messaging: {
    title: "Messaging",
    summary: "Send timely order and service updates through the channels customers already use.",
  },
  "Security & Firewall": {
    title: "Security & Firewall",
    summary: "Protect accounts, forms and site traffic from spam, compromised credentials and unsafe requests.",
  },
  AI: {
    title: "AI",
    summary: "Speed up store management and customer support with AI assistance.",
  },
  ERP: {
    title: "ERP",
    summary: "Keep orders, products and stock aligned between Prostack and your back-office system.",
  },
  Operations: {
    title: "Operations",
    summary: "Capture site issues with context so your team can resolve them quickly.",
  },
  "Developer Tools": {
    title: "Developer Tools",
    summary: "Inspect storefront themes and troubleshoot development changes more efficiently.",
  },
};

export function getExtensionCategoryInfo(category: string) {
  return EXTENSION_CATEGORY_INFO[category] ?? {
    title: category,
    summary: "Add this capability to your Prostack workflow without building a separate tool.",
  };
}
