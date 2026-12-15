"use client";

import React, { useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Search,
  X,
  Layers,
  Cpu,
  LayoutGrid,
  Puzzle,
  FileText,
  PenTool,
  BookOpen,
  Users,
  ShoppingCart,
  Award,
  Star,
  Gift,
  KeyRound,
  ShieldAlert,
  Lock,
  Cloud,
  ShieldCheck,
  Globe,
  MailWarning,
  ScanSearch,
  MapPin,
  Truck,
  PackageCheck,
  Zap,
  Send,
  Box,
  MessageSquare,
  Mail,
  MessageCircle,
  Banknote,
  CreditCard,
  Wallet,
  QrCode,
  Sparkles,
  Image as ImageIcon,
  Languages,
  Bot,
  Database,
  Smartphone,
  Store,
  Calendar,
  Heart,
  Camera,
  ShoppingBag,
  Orbit,
  Code2,
} from "lucide-react";
import { PRODUCTS_DATA, ProductItem, ProductKind } from "@/lib/productsData";
import { ProductDetailModal } from "@/components/products/ProductDetailModal";

type CatalogTab = "all" | ProductKind;

const EXTENSION_ICON_MAP: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; bg: string }
> = {
  "liquid-devtools": { icon: Code2, bg: "bg-indigo-600" },
  "ext-services-projects": { icon: FileText, bg: "bg-teal-600" },
  "ext-website-editor": { icon: PenTool, bg: "bg-sky-600" },
  "ext-guides": { icon: BookOpen, bg: "bg-[#202B61]" },
  "ext-members": { icon: Users, bg: "bg-indigo-600" },
  "ext-abandoned-cart": { icon: ShoppingCart, bg: "bg-amber-500" },
  "ext-loyalty-points": { icon: Award, bg: "bg-purple-600" },
  "ext-product-reviews": { icon: Star, bg: "bg-amber-500" },
  "ext-promotions-gifts": { icon: Gift, bg: "bg-rose-500" },
  "ext-connected-signin": { icon: KeyRound, bg: "bg-blue-600" },
  "ext-akismet": { icon: ShieldAlert, bg: "bg-sky-600" },
  "ext-breached-password": { icon: Lock, bg: "bg-[#202B61]" },
  "ext-cloudflare": { icon: Cloud, bg: "bg-orange-500" },
  "ext-cloudflare-turnstile": { icon: ShieldCheck, bg: "bg-orange-600" },
  "ext-google-web-risk": { icon: Globe, bg: "bg-blue-600" },
  "ext-hibp": { icon: MailWarning, bg: "bg-sky-600" },
  "ext-virustotal": { icon: ScanSearch, bg: "bg-indigo-600" },
  "ext-address-lookup": { icon: MapPin, bg: "bg-emerald-600" },
  "ext-aramex": { icon: Truck, bg: "bg-red-600" },
  "ext-order-tracking": { icon: PackageCheck, bg: "bg-sky-600" },
  "ext-quiqup": { icon: Zap, bg: "bg-orange-500" },
  "ext-shiprocket": { icon: Send, bg: "bg-purple-600" },
  "ext-smsa-express": { icon: Box, bg: "bg-red-600" },
  "ext-sms": { icon: MessageSquare, bg: "bg-rose-500" },
  "ext-email-sending": { icon: Mail, bg: "bg-[#202B61]" },
  "ext-whatsapp": { icon: MessageCircle, bg: "bg-emerald-500" },
  "ext-cod": { icon: Banknote, bg: "bg-emerald-600" },
  "ext-network-intl": { icon: CreditCard, bg: "bg-blue-600" },
  "ext-razorpay": { icon: Wallet, bg: "bg-indigo-600" },
  "ext-stripe": { icon: CreditCard, bg: "bg-violet-600" },
  "ext-tabby": { icon: Wallet, bg: "bg-emerald-500" },
  "ext-tamara": { icon: Wallet, bg: "bg-amber-500" },
  "ext-tap-payments": { icon: CreditCard, bg: "bg-[#202B61]" },
  "ext-telr": { icon: CreditCard, bg: "bg-sky-600" },
  "ext-upi-qr": { icon: QrCode, bg: "bg-emerald-600" },
  "ext-assistant": { icon: Sparkles, bg: "bg-indigo-600" },
  "ext-photoroom": { icon: ImageIcon, bg: "bg-pink-600" },
  "ext-ai-writer": { icon: Languages, bg: "bg-[#202B61]" },
  "ext-store-concierge": { icon: Bot, bg: "bg-[#202B61]" },
  "ext-odoo-connector": { icon: Database, bg: "bg-purple-700" },
  "ext-mobile-app": { icon: Smartphone, bg: "bg-teal-600" },
  "ext-invitation-cards": { icon: QrCode, bg: "bg-rose-600" },
  "ext-plan-it-yourself": { icon: Calendar, bg: "bg-pink-600" },
  "ext-occasion-page": { icon: Globe, bg: "bg-purple-600" },
  "ext-circles": { icon: Users, bg: "bg-[#202B61]" },
  "ext-memories-wall": { icon: Camera, bg: "bg-rose-600" },
  "ext-occasions": { icon: Heart, bg: "bg-purple-600" },
  "ext-gift-lists": { icon: Gift, bg: "bg-pink-600" },
  "ext-commerce": { icon: ShoppingBag, bg: "bg-blue-600" },
  "ext-marketplace": { icon: Store, bg: "bg-indigo-600" },
  "ext-orbit-ops": { icon: Orbit, bg: "bg-amber-500" },
};

export const ProductsCatalog: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CatalogTab>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const softwareCount = useMemo(
    () => PRODUCTS_DATA.filter((p) => (p.productType || "software") === "software").length,
    []
  );
  const appsCount = useMemo(
    () => PRODUCTS_DATA.filter((p) => p.productType === "app").length,
    []
  );
  const extensionsCount = useMemo(
    () => PRODUCTS_DATA.filter((p) => p.productType === "extension").length,
    []
  );

  const TABS = [
    {
      id: "all" as CatalogTab,
      title: "All Products",
      count: softwareCount + appsCount,
      icon: Layers,
    },
    {
      id: "software" as CatalogTab,
      title: "Software",
      count: softwareCount,
      icon: Cpu,
    },
    {
      id: "app" as CatalogTab,
      title: "Apps",
      count: appsCount,
      icon: LayoutGrid,
    },
    {
      id: "extension" as CatalogTab,
      title: "Extensions",
      count: extensionsCount,
      icon: Puzzle,
    },
  ];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return PRODUCTS_DATA.filter((product) => {
      const kind = product.productType || "software";

      // Exclude extensions from "All Products" unless searching
      if (activeTab === "all") {
        if (!q && kind === "extension") return false;
      } else if (kind !== activeTab) {
        return false;
      }

      if (q) {
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesTagline = product.tagline.toLowerCase().includes(q);
        const matchesCategory = product.category.toLowerCase().includes(q);
        const matchesExtGroup = product.extensionCategory?.toLowerCase().includes(q) ?? false;
        const matchesTags = product.tags.some((t) => t.toLowerCase().includes(q));
        const matchesFeature = product.features.some((f) => f.toLowerCase().includes(q));
        if (
          !matchesName &&
          !matchesDesc &&
          !matchesTagline &&
          !matchesCategory &&
          !matchesExtGroup &&
          !matchesTags &&
          !matchesFeature
        ) {
          return false;
        }
      }

      return true;
    });
  }, [activeTab, searchQuery]);

  return (
    <div
      id="products-catalog"
      className="gutter-x w-full pt-3 sm:pt-4 pb-12 sm:pb-16 bg-white text-left font-sans select-none"
    >
      <div className="max-w-[1440px] w-full mx-auto space-y-5 sm:space-y-6">
        {/* ── TOP FILTER BAR ── */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 py-3.5 sm:py-4 border-t border-b border-slate-200/90">
          <div className="inline-flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-heading font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${isActive
                      ? "bg-[#202B61] text-white"
                      : "text-[#202B61]/85 hover:text-[#202B61] hover:bg-slate-100/70"
                    }`}
                >
                  <IconComponent
                    className={`w-3.5 sm:w-4 h-3.5 sm:h-4 ${isActive ? "text-white" : "text-[#202B61]/75"
                      }`}
                  />
                  <span>{tab.title}</span>
                  <span
                    className={`text-[11px] font-mono font-medium ${isActive ? "text-white/75" : "text-slate-400"
                      }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72 lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search the catalog"
              className="w-full bg-slate-50/60 hover:bg-white focus:bg-white border border-slate-200/80 hover:border-slate-300 focus:border-[#202B61] text-xs sm:text-sm text-[#202B61] placeholder-slate-400 rounded-full pl-9 pr-8 py-2 transition-colors outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#202B61] p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ── 3-COLUMN PRODUCT CARDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 pt-1">
          {filteredProducts.map((product) => {
            const isExtension = product.productType === "extension";
            const badgeText =
              product.accessLabel ||
              (product.pricingType === "free" ? "Free" : "Paid");

            // Simple, clean round-icon card for Extensions (no image banner)
            if (isExtension) {
              const meta = EXTENSION_ICON_MAP[product.id] || {
                icon: Puzzle,
                bg: "bg-[#202B61]",
              };
              const ExtIcon = meta.icon;

              return (
                <div
                  key={product.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProduct(product)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProduct(product);
                    }
                  }}
                  className="group flex flex-col justify-between rounded-lg bg-slate-50/60 hover:bg-white border border-slate-200/90 hover:border-[#202B61] transition-colors duration-200 p-4 sm:p-5 text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#202B61]"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Solid colored round circle containing crisp white icon */}
                        <div
                          className={`w-9 h-9 rounded-full ${meta.bg} flex items-center justify-center shrink-0`}
                        >
                          <ExtIcon className="w-4 h-4 text-white" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-heading font-bold text-[15px] text-[#202B61] leading-snug truncate">
                            {product.name}
                          </div>
                          <p className="font-sans text-[11px] text-[#202B61]/60 truncate">
                            {product.extensionCategory || product.category}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-[4px] text-[10px] font-heading font-semibold border ${badgeText === "Paid"
                            ? "bg-amber-50 text-amber-800 border-amber-200/80"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                          }`}
                      >
                        {badgeText}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-[#202B61]/75 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-3 mt-2 border-t border-slate-200/60 flex items-center justify-between text-xs font-heading font-semibold text-[#202B61]">
                    <span>View details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              );
            }

            // Software & Apps Card Layout
            const displayTags = product.tags.slice(0, 3);
            return (
              <div
                key={product.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProduct(product)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProduct(product);
                  }
                }}
                className="group flex flex-col justify-between rounded-lg bg-white border border-slate-200/90 hover:border-[#202B61] transition-colors duration-200 text-left cursor-pointer overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#202B61]"
              >
                {/* Top Preview Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#121836] border-b border-slate-200/80">
                  <img
                    src={product.previewImage}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15 pointer-events-none" />

                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs border border-slate-200/90 text-[#202B61] font-heading font-semibold text-[11px] px-2.5 py-0.5 rounded-[4px]">
                    {badgeText}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {displayTags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-[4px] text-[11px] font-medium bg-slate-100 text-[#202B61]/80 border border-slate-200/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-[4px] border border-slate-200/90 bg-white flex items-center justify-center overflow-hidden shrink-0 p-0.5">
                        <img
                          src={product.logo}
                          alt=""
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <h3 className="font-heading font-bold text-base sm:text-lg text-[#202B61] leading-snug truncate">
                        {product.name}
                      </h3>
                    </div>

                    <p className="font-sans text-[13px] text-[#202B61]/75 line-clamp-3 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-2 flex items-center gap-1.5 text-xs font-heading font-semibold text-[#202B61]">
                    <span>View details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 px-4 rounded-lg border border-dashed border-slate-200 bg-slate-50/50 space-y-3">
            <p className="font-heading font-bold text-base text-[#202B61]">
              No products found
            </p>
            <p className="font-sans text-xs text-[#202B61]/70 max-w-sm mx-auto">
              No products or extensions match &ldquo;{searchQuery}&rdquo;. Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveTab("all");
              }}
              className="px-4 py-2 rounded-[4px] bg-[#202B61] text-white font-heading font-bold text-xs cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
