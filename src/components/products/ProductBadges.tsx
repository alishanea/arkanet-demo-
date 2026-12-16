import { Laptop, Smartphone } from "lucide-react";
import type { ProductItem } from "@/lib/productsData";

export function ProductAccessBadge({ product, dark = false }: { product: ProductItem; dark?: boolean }) {
  const isFree = product.pricingType === "free";
  const label = product.access === "included"
    ? "Free with Prostack"
    : product.access === "provider"
      ? "Provider charges"
      : isFree
        ? "Free"
        : product.pricingType === "premium" ? "Paid" : "";

  if (!label) return null;

  const colors = dark
    ? isFree ? "border-emerald-800 bg-emerald-950 text-emerald-200"
      : product.access === "provider" ? "border-amber-800 bg-amber-950 text-amber-200"
      : "border-indigo-700 bg-indigo-950 text-indigo-200"
    : isFree ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : product.access === "provider" ? "border-amber-200 bg-amber-50 text-amber-900"
      : "border-indigo-100 bg-indigo-50 text-[#202B61]";

  return (
    <span className={`inline-flex rounded border px-2.5 py-1 text-[11px] font-bold leading-tight ${colors}`}>
      {label}
    </span>
  );
}

export function ProductPlatformTags({ product, dark = false }: { product: ProductItem; dark?: boolean }) {
  const pillClass = `inline-flex items-center justify-center rounded px-2 py-0.5 text-[11px] font-semibold ${dark ? "bg-slate-700 text-slate-100" : "bg-slate-100 text-slate-700"}`;
  const platforms = product.platforms ?? [];
  const hasLaptop = product.type === "extension"
    ? !platforms.includes("Mobile app") || platforms.includes("Web app") || platforms.includes("PC app")
    : platforms.includes("PC app") || platforms.includes("Web app");
  const hasMobile = product.type === "extension"
    ? !platforms.includes("PC app") || platforms.includes("Mobile app") || platforms.includes("Web app")
    : platforms.includes("Mobile app");

  return (
    <>
      {product.type === "software" && (
        <span className={pillClass}>Software</span>
      )}
      {hasLaptop && (
        <span className={pillClass} title="Laptop / Desktop" aria-label="Laptop">
          <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
      {hasMobile && (
        <span className={pillClass} title="Mobile" aria-label="Mobile">
          <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
    </>
  );
}
