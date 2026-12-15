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
  const tags = product.type === "extension"
    ? [product.platforms?.includes("Mobile app") && !product.platforms.includes("Web app") && !product.platforms.includes("PC app")
      ? "Mobile"
      : product.platforms?.includes("PC app") && !product.platforms.includes("Web app") && !product.platforms.includes("Mobile app")
        ? "Laptop"
        : "Laptop & mobile"]
    : product.type === "software"
      ? ["Software", ...(product.platforms ?? [])]
      : product.platforms ?? [];

  return tags.map((tag) => (
    <span key={tag} className={`rounded px-2 py-0.5 text-[11px] font-semibold ${dark ? "bg-slate-700 text-slate-100" : "bg-slate-100 text-slate-700"}`}>
      {tag}
    </span>
  ));
}
