"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
ArrowUpRight, Boxes, LayoutGrid, Layers, Puzzle, Search, X,
} from "lucide-react";
import { PRODUCTS_DATA, type ProductItem, type ProductType } from "@/lib/productsData";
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
  prostack: "Design pages, track stock and manage orders from one dashboard.",
  orbit: "Discuss projects, assign tasks and follow deadlines in one workspace.",
  "neuraldesk-ai": "Ask a question and see which manuals or contracts support the answer.",
  "arkcloud-gateway": "Check each user’s identity before granting access to an app.",
  "devstream-cicd": "Run tests and preview code changes before releasing them to users.",
  "arkmetrics-studio": "See where shoppers leave checkout and how quickly pages load.",
  "ark-validator-cli": "Find slow pages, broken links and missing search metadata.",
  "gitaudit-scanner": "Spot exposed passwords and API keys before committing code.",
  haulix: "Compare trip earnings with fuel costs, wages and driver payments.",
  "arkanet-hotel-suite": "Check room availability, manage guest stays and issue invoices.",
  "fin-book": "Record gold weight and purity, calculate loan amounts and track repayments.",
  solgen: "Compare system sizes, estimate savings and share a PDF quote.",
  "arkanet-creative-studio": "Remove backgrounds and place products in new scenes for ads and listings.",
};

const PRODUCT_FILTERS = [
  { id: "all", title: "All Products", icon: Layers },
  { id: "software", title: "Software", icon: Boxes },
  { id: "app", title: "Apps", icon: LayoutGrid },
  { id: "extension", title: "Extensions", icon: Puzzle },
] as const;

const FILTERS_WITH_COUNTS = PRODUCT_FILTERS.map((filter) => ({
  ...filter,
  count: filter.id === "all"
    ? PRODUCTS_DATA.filter((product) => product.type !== "extension").length
    : PRODUCTS_DATA.filter((product) => product.type === filter.id).length,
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
  const [activeCategory, setActiveCategory] = useState<"all" | ProductType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PRODUCTS_DATA.filter((product) => {
      if (activeCategory === "all" && product.type === "extension") return false;
      if (activeCategory !== "all" && product.type !== activeCategory) return false;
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
        <div className="flex flex-col justify-between gap-3 border-y border-slate-200 py-3.5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Product type">
            {FILTERS_WITH_COUNTS.map(({ id, title, count, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={activeCategory === id}
                onClick={() => setActiveCategory(id)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${activeCategory === id
                  ? "bg-[#202B61] text-white"
                  : "text-[#202B61] hover:bg-slate-100"
                  }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {title}
                <span className="text-xs tabular-nums opacity-70">{count}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full shrink-0 lg:w-80">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              aria-label="Search the product catalog"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search the catalog"
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-9 text-sm text-[#202B61] outline-none placeholder:text-slate-500 focus:border-[#202B61] [&::-webkit-search-cancel-button]:appearance-none"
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
                    <p className="text-sm font-semibold text-slate-700">{PRODUCT_SUMMARIES[product.id] ?? product.tagline ?? product.description}</p>
                    {CARD_DESCRIPTIONS[product.id] && (
                      <p className="text-sm text-slate-600">{CARD_DESCRIPTIONS[product.id]}</p>
                    )}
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
                        <h4 className="font-heading text-sm font-bold text-[#202B61]">
                          {product.name}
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
              onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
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
