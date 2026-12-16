"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Download, MessageCircle, Puzzle, X } from "lucide-react";
import type { ProductItem } from "@/lib/productsData";
import { ProductAccessBadge, ProductPlatformTags } from "./ProductBadges";
import { ExtensionIcon } from "./ExtensionIcon";
import { getExtensionCategoryInfo } from "@/lib/extensionCategoryInfo";

interface ProductDetailModalProps {
  product: ProductItem;
  onClose: () => void;
}

const accessDetails = {
  included: "This extension is free with an active Prostack subscription.",
  paid: "This is a paid Prostack add-on, separate from the subscription.",
  provider: "Third-party provider charges apply. Check the provider’s terms for billing details.",
};

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const images = [...new Set(product.screenshots)].filter(src => src !== product.previewImage);
  const currentImage = images[activeImageIdx] ?? images[0];
  const isProstackExtension = product.type === "extension" && product.worksWith?.includes("Prostack") && product.access;
  const isExtension = product.type === "extension";
  const enquiry = encodeURIComponent(`Hi Arkanet, I'm interested in ${product.name}. Could you share more details and explain how to get started?`);
  const availability = product.comingSoon ? "Coming soon" : undefined;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#202B61]/60 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left text-[#202B61] shadow-2xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="flex min-w-0 items-start gap-3">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center ${isExtension ? "" : "rounded-md border border-slate-200 bg-white p-1"}`}>
              {isExtension
                ? <ExtensionIcon name={product.name} className="h-9 w-9" />
                : product.logo
                  ? <img src={product.logo} alt={`${product.name} icon`} width={50} height={50} className="h-full w-full object-contain" />
                  : <Puzzle aria-hidden="true" className="h-5 w-5" />}
            </div>
            <div>
              <h3 id="product-detail-title" className="font-heading text-lg font-extrabold">{product.name}</h3>
              {!isExtension && <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <ProductAccessBadge product={product} />
                <ProductPlatformTags product={product} />
                {availability && <span className="text-xs font-semibold text-slate-600">{availability}</span>}
              </div>}
            </div>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            autoFocus
            onClick={onClose}
            className="shrink-0 rounded p-2 text-slate-600 hover:bg-slate-200 focus-visible:ring-2 focus-visible:ring-[#202B61]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto p-4 sm:space-y-6 sm:p-6">
          {isExtension && <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-[#202B61]">{getExtensionCategoryInfo(product.category).title}</span>
            <ProductAccessBadge product={product} />
            <ProductPlatformTags product={product} />
            {availability && <span className="text-xs font-semibold text-slate-600">{availability}</span>}
          </div>}

          {isExtension && product.access && product.access !== "contact" && (
            <p className="rounded-md border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm text-[#202B61]">
              {accessDetails[product.access]}
            </p>
          )}

          <div className="space-y-4">
            {isExtension ? (
              <>
                <div className="space-y-1.5">
                  <h4 className="font-heading text-sm font-bold">What it does</h4>
                  <p className="text-sm leading-relaxed text-slate-700">{product.description}</p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-heading text-sm font-bold">Why use it?</h4>
                  <p className="text-sm leading-relaxed text-slate-700">{product.why}</p>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                {product.tagline && <h4 className="font-heading font-bold">{product.tagline}</h4>}
                <p className="text-sm leading-relaxed text-slate-700">{product.description}</p>
              </div>
            )}
            {product.worksWith?.length ? (
              <p className="text-sm text-slate-700"><strong>Works with</strong> {product.worksWith.join(", ")}</p>
            ) : null}
          </div>

          {!isExtension && currentImage && (
            <div className="space-y-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                <Image src={currentImage} alt={`${product.name} preview ${activeImageIdx + 1}`} fill sizes="(max-width: 768px) 95vw, 850px" className="object-contain" />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {images.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      aria-label={`Show preview ${index + 1}`}
                      aria-pressed={index === activeImageIdx}
                      onClick={() => setActiveImageIdx(index)}
                      className={`relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded border-2 ${index === activeImageIdx ? "border-[#202B61]" : "border-slate-200"}`}
                    >
                      <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {!isExtension && product.overview && (
            <p className="text-sm leading-relaxed text-slate-700">{product.overview}</p>
          )}

          {!isExtension && product.idealFor?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {product.idealFor.map((audience) => (
                <span key={audience} className="rounded-md border border-indigo-100 bg-indigo-50/70 px-2.5 py-1 text-xs font-semibold text-[#202B61]">
                  {audience}
                </span>
              ))}
            </div>
          ) : null}

          {!isExtension && product.stats && (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{product.stats.stat1.label}</div>
                <div className="mt-0.5 font-heading text-lg font-extrabold text-[#202B61]">{product.stats.stat1.value}</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{product.stats.stat2.label}</div>
                <div className="mt-0.5 font-heading text-lg font-extrabold text-[#202B61]">{product.stats.stat2.value}</div>
              </div>
            </div>
          )}

          {!isExtension && product.features?.length ? (
            <div className="space-y-2">
              <h4 className="font-heading text-sm font-bold">Key features &amp; characteristics</h4>
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 rounded-md bg-slate-50 p-3 text-sm text-slate-700">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {!isExtension && product.techStack?.length ? (
            <div className="space-y-2">
              <h4 className="font-heading text-sm font-bold">Platforms &amp; technology</h4>
              <div className="flex flex-wrap gap-1.5" aria-label="Technology and compatibility">
                {product.techStack.map((tech) => (
                  <span key={tech} className="rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{tech}</span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 p-4">
          <button type="button" onClick={onClose} className="rounded border border-slate-200 bg-white px-4 py-2 text-xs font-bold hover:bg-slate-100">
            Close
          </button>
          {isProstackExtension && (
            <a href="https://prostack.arkanet.ae/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-[#202B61] px-4 py-2 text-xs font-bold text-white">
              Explore Prostack <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
          {!isExtension && (
            <a
              href={`https://wa.me/919074104372?text=${enquiry}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              className="inline-flex items-center gap-2 rounded bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" /> Enquire on WhatsApp
            </a>
          )}
          {product.downloadUrl && (
            <a href={product.downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-[#202B61] px-4 py-2 text-xs font-bold text-white">
              Download <Download aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}
