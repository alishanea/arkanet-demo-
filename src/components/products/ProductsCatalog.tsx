"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, Boxes, Puzzle, Search, X,
} from "lucide-react";
import { PRODUCTS_DATA, type ProductItem } from "@/lib/productsData";
import { ProductAccessBadge, ProductPlatformTags } from "./ProductBadges";
import { ProductDetailModal } from "./ProductDetailModal";
import { ExtensionIcon } from "./ExtensionIcon";
import { getExtensionCategoryInfo } from "@/lib/extensionCategoryInfo";

const PRODUCT_SUMMARIES: Record<string, string> = {
  prostack: "Website and online store builder",
  orbit: "Team chat and task manager",
  "neuraldesk-ai": "AI search for company documents",
  "arkcloud-gateway": "Access control for cloud apps",
  "devstream-cicd": "Automated software deployment",
  "arkmetrics-studio": "Sales and app analytics dashboard",
  "ark-validator-cli": "Website performance and SEO checker",
  "gitaudit-scanner": "Secret scanner for Git repositories",
  haulix: "Fleet and trip accounting app",
  "arkanet-hotel-suite": "Hotel booking and billing software",
  "fin-book": "Gold loan and finance software",
  solgen: "Solar price and quote calculator",
  "arkanet-creative-studio": "Product image creator and editor",
};

const CARD_DESCRIPTIONS: Record<string, string> = {
  prostack: "Design pages, edit Liquid themes, track stock and manage orders across multiple stores with local currency and tax settings.",
  orbit: "Bring team chat, Outlook email and Kanban task boards into one workspace so managers and clients can review progress together.",
  "neuraldesk-ai": "Ask questions about manuals, contracts and records in plain language, with instant citations linking directly to source passages.",
  "arkcloud-gateway": "Verify user identity before passing traffic to cloud apps, assign role permissions and review access logs across environments.",
  "devstream-cicd": "Automate builds, spin up live preview links for every pull request and roll back releases safely if an issue appears.",
  "arkmetrics-studio": "Track how visitors move from browsing to checkout alongside page speed and errors, with instant alerts and PDF reports.",
  "ark-validator-cli": "Check any site from your terminal or CI pipeline for slow pages, layout shifts, broken links, missing SEO tags and accessibility.",
  "gitaudit-scanner": "Scan local changes and commit history offline for exposed API keys, passwords and private tokens before they reach your repo.",
  haulix: "Connect driver trip sheets to office accounts, record fuel and deliveries offline and settle balances with WhatsApp statements.",
  "arkanet-hotel-suite": "Keep bookings, guest IDs, room requests and GST invoices together from check-in to checkout, with offline Google Drive sync.",
  "fin-book": "Manage gold loans, currency exchange and daily counter receipts on your own drive, with interest tracking and offline billing.",
  solgen: "Calculate solar sizing, compare up to three system quotes against electricity bills and share branded PDF proposals offline.",
  "arkanet-creative-studio": "Cut products out of their original backgrounds, generate new studio scenes and refine artwork edges for ads and listings.",
};

const PRODUCT_FILTERS = [
  { id: "apps-software", title: "Apps & Software", icon: Boxes },
  { id: "extension", title: "Extensions", icon: Puzzle },
] as const;

type ProductFilterId = (typeof PRODUCT_FILTERS)[number]["id"];

const FILTERS_WITH_COUNTS = PRODUCT_FILTERS.map((filter) => ({
  ...filter,
  count: filter.id === "apps-software"
    ? PRODUCTS_DATA.filter((product) => product.type !== "extension").length
    : PRODUCTS_DATA.filter((product) => product.type === "extension").length,
}));

const PRODUCTS_PINNED_TO_BOTTOM = new Set([
  "neuraldesk-ai",
  "arkcloud-gateway",
  "devstream-cicd",
  "arkmetrics-studio",
  "ark-validator-cli",
  "gitaudit-scanner",
]);

export function ProductsCatalog() {
  const [activeCategory, setActiveCategory] = useState<ProductFilterId>("apps-software");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PRODUCTS_DATA.filter((product) => {
      if (activeCategory === "apps-software" && product.type === "extension") return false;
      if (activeCategory === "extension" && product.type !== "extension") return false;
      return !query || [
        product.name,
        product.type,
        product.description,
        PRODUCT_SUMMARIES[product.id] ?? "",
        CARD_DESCRIPTIONS[product.id] ?? "",
        product.tagline ?? "",
        product.category,
        ...(product.features ?? []),
        ...(product.worksWith ?? []),
        ...(product.platforms ?? []),
      ].some((value) => value.toLowerCase().includes(query));
    });
  }, [activeCategory, searchQuery]);

  const standaloneProducts = filteredProducts.filter((product) => product.type !== "extension");
  const standalone = [
    ...standaloneProducts.filter((product) => !PRODUCTS_PINNED_TO_BOTTOM.has(product.id)),
    ...standaloneProducts.filter((product) => PRODUCTS_PINNED_TO_BOTTOM.has(product.id)),
  ];
  const extensionGroups = new Map<string, ProductItem[]>();
  for (const product of filteredProducts) {
    if (product.type !== "extension") continue;
    const group = extensionGroups.get(product.category) ?? [];
    group.push(product);
    extensionGroups.set(product.category, group);
  }

  return (
    <section id="products-catalog" className="w-full bg-white text-left font-sans">
      <div className="mx-auto w-full max-w-[1440px] space-y-6 sm:space-y-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 pt-1 lg:flex-row lg:items-center">
          <div className="grid grid-cols-2 sm:inline-flex w-full sm:w-fit flex-nowrap items-center gap-1 rounded-full border border-slate-200/90 bg-slate-100/80 p-1" role="group" aria-label="Product type">
            {FILTERS_WITH_COUNTS.map(({ id, title, count, icon: Icon }) => {
              const isActive = activeCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(id)}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm ${isActive
                    ? "bg-[#202B61] text-white shadow-sm"
                    : "text-[#202B61]/80 hover:bg-white/70 hover:text-[#202B61]"
                    }`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  <span>{title}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${isActive
                    ? "bg-white/15 text-white"
                    : "border border-slate-200/80 bg-white text-[#202B61]/75"
                    }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full shrink-0 lg:w-80">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              aria-label="Search the product catalog"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search the catalog"
              className="w-full rounded-full border border-slate-200/90 bg-white py-2.5 pl-10 pr-9 text-sm text-[#202B61] shadow-2xs outline-none transition-colors placeholder:text-slate-400 focus:border-[#202B61] focus:ring-2 focus:ring-[#202B61]/10 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-500 hover:bg-slate-200"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {standalone.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {standalone.map((product) => (
              <article
                key={product.id}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200 bg-slate-100">
                  {product.previewImage && (
                    <img src={product.previewImage} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                  )}
                  <div className="absolute right-3 top-3">
                    <ProductAccessBadge product={product} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-[#202B61]">{product.category}</span>
                    <ProductPlatformTags product={product} />
                  </div>
                  <div className="flex items-center gap-3">
                    {product.logo && (
                      <img src={product.logo} alt="" loading="lazy" className="h-9 w-9 shrink-0 rounded-md border border-slate-200 bg-white object-contain p-0.5" />
                    )}
                    <h3 className="m-0 font-heading font-extrabold text-[#202B61]">{product.name}</h3>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-700">{PRODUCT_SUMMARIES[product.id] ?? product.tagline ?? product.description}</div>
                    <p className="text-sm text-slate-600">{CARD_DESCRIPTIONS[product.id] ?? product.description}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`View details for ${product.name}`}
                    onClick={() => setSelectedProduct(product)}
                    className="mt-auto inline-flex w-fit items-center gap-2 pt-2 text-xs font-bold text-[#202B61] before:absolute before:inset-0 before:rounded-lg focus-visible:before:ring-2 focus-visible:before:ring-[#202B61]"
                  >
                    View details <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {extensionGroups.size > 0 && (
          <div className="space-y-6">
            {[...extensionGroups].map(([category, products]) => (
              <div className="space-y-3" key={category}>
                <div className="pb-2">
                  <h3 className="font-heading font-bold text-[#202B61]">{getExtensionCategoryInfo(category).title}</h3>
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <article
                      key={product.id}
                      className="relative flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4"
                    >
                      <ExtensionIcon name={product.name} className="mt-0.5 h-10 w-10 scale-[0.9025]" />
                      <div className="flex min-w-0 flex-1 flex-col gap-2 self-stretch">
                        <h4 className="flex items-center gap-2 font-heading text-sm font-bold text-[#202B61]">
                          <span>{product.name}</span>
                          {product.isNew && (
                            <span className="rounded-full bg-[#202B61] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                              New
                            </span>
                          )}
                        </h4>
                        <p className="line-clamp-2 text-sm text-slate-700">{product.description}</p>
                        <div className="mt-auto flex flex-wrap items-center gap-1.5">
                          <ProductAccessBadge product={product} />
                          <ProductPlatformTags product={product} />
                          {product.comingSoon && <span className="text-xs font-semibold text-[#202B61]">Coming soon</span>}
                          <a
                            href={product.extensionUrl}
                            aria-label={`More info about ${product.name} on Prostack`}
                            className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#202B61] before:absolute before:inset-0 before:rounded-lg focus-visible:before:ring-2 focus-visible:before:ring-[#202B61]"
                          >
                            More info
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="space-y-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="font-heading font-bold text-[#202B61]">No products found</p>
            {searchQuery.trim() && <p className="text-sm text-slate-700">No products match “{searchQuery.trim()}” in this category.</p>}
            <button
              type="button"
              onClick={() => { setSearchQuery(""); setActiveCategory("apps-software"); }}
              className="rounded bg-[#202B61] px-4 py-2 text-xs font-bold text-white"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
      </AnimatePresence>
    </section>
  );
}
