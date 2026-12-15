"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Boxes, LayoutGrid, Layers, Puzzle, Search, X,
} from "lucide-react";
import { PRODUCTS_DATA, type ProductItem, type ProductType } from "@/lib/productsData";
import { ProductAccessBadge, ProductPlatformTags } from "./ProductBadges";
import { ProductDetailModal } from "./ProductDetailModal";

const PRODUCT_FILTERS = [
  { id: "all", title: "All Products", icon: Layers },
  { id: "software", title: "Software", icon: Boxes },
  { id: "app", title: "Apps", icon: LayoutGrid },
  { id: "extension", title: "Extensions", icon: Puzzle },
] as const;

const FILTERS_WITH_COUNTS = PRODUCT_FILTERS.map((filter) => ({
  ...filter,
  count: filter.id === "all"
    ? PRODUCTS_DATA.length
    : PRODUCTS_DATA.filter((product) => product.type === filter.id).length,
}));

export function ProductsCatalog() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProductType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PRODUCTS_DATA.filter((product) => {
      if (activeCategory !== "all" && product.type !== activeCategory) return false;
      return !query || [
        product.name,
        product.type,
        product.description,
        product.tagline ?? "",
        product.category,
        ...(product.features ?? []),
        ...(product.worksWith ?? []),
        ...(product.platforms ?? []),
      ].some((value) => value.toLowerCase().includes(query));
    });
  }, [activeCategory, searchQuery]);

  const standalone = filteredProducts.filter((product) => product.type !== "extension");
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

        {(activeCategory === "all" || activeCategory === "extension") && (
          <aside className="flex flex-col gap-4 rounded-lg border border-indigo-100 bg-gradient-to-r from-indigo-50 to-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#202B61] text-white">
                <Puzzle aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <div className="font-heading text-sm font-bold text-[#202B61]">Prostack extension access</div>
                <p className="mt-1 max-w-3xl text-sm text-slate-700">
                  Extensions marked <strong>Free with Prostack</strong> require an active Prostack subscription.
                  Paid add-ons and third-party provider charges are separate.
                </p>
              </div>
            </div>
            {activeCategory === "all" && (
              <button
                type="button"
                onClick={() => setActiveCategory("extension")}
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded border border-indigo-200 bg-white px-3.5 py-2 text-xs font-bold text-[#202B61] hover:border-[#202B61]"
              >
                Browse extensions <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </aside>
        )}

        {standalone.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {standalone.map((product) => (
              <article
                key={product.id}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md"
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
                    <h3 className="font-heading font-extrabold text-[#202B61]">{product.name}</h3>
                  </div>
                  <p className="line-clamp-3 text-sm text-slate-700">{product.description}</p>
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
          <div className="space-y-6 rounded-xl border border-[#343843] bg-[#23262c] p-4 text-slate-100 sm:p-6">
            <h2 className="font-heading font-extrabold !text-white">Extensions</h2>
            {[...extensionGroups].map(([category, products]) => (
              <div className="space-y-3" key={category}>
                <h3 className="border-b border-[#414650] pb-2 font-heading font-bold !text-slate-100">{category}</h3>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <article
                      key={product.id}
                      className="relative flex items-start gap-3 rounded-lg border border-[#383d46] bg-[#1c2024] p-4 transition hover:border-indigo-400 hover:bg-[#252931]"
                    >
                      {product.logo ? (
                        <img src={product.logo} alt="" loading="lazy" className="mt-0.5 h-10 w-10 shrink-0 rounded-full object-contain" />
                      ) : (
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-900 text-indigo-100">
                          <Puzzle aria-hidden="true" className="h-4 w-4" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-heading text-sm font-bold !text-slate-50">
                            <button
                              type="button"
                              aria-label={`View details for ${product.name}`}
                              onClick={() => setSelectedProduct(product)}
                              className="text-left before:absolute before:inset-0 before:rounded-lg focus-visible:before:ring-2 focus-visible:before:ring-indigo-300"
                            >
                              {product.name}
                            </button>
                          </h4>
                          <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-300" />
                        </div>
                        <p className="line-clamp-2 text-sm !text-slate-300">{product.description}</p>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <ProductAccessBadge product={product} dark />
                          <ProductPlatformTags product={product} dark />
                          {product.comingSoon && <span className="text-xs font-semibold text-indigo-200">Coming soon</span>}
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
