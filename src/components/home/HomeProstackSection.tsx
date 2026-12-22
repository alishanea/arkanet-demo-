"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Layout,
  ShoppingBag,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface HomeProstackSectionProps {
  onOpenBooking?: () => void;
}

interface PillarItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const PILLARS: PillarItem[] = [
  {
    icon: Layout,
    title: "Build with freedom.",
    description:
      "Assemble modern editorial pages with drag-and-drop ease, revision history, and Shopify-compatible Liquid themes that grant your engineering team code autonomy and rapid deployment.",
  },
  {
    icon: ShoppingBag,
    title: "Transact without limits.",
    description:
      "Manage expansive product catalogs, live warehouse inventory sync, and high-concurrency global checkouts with multi-currency processing, clear tax compliance, and zero arbitrary revenue penalties.",
  },
  {
    icon: Zap,
    title: "Scale at the edge.",
    description:
      "Deliver fast sub-second content distribution, automated 95+ Core Web Vitals speed, automated dynamic search indexation, and robust role-based security without third-party plugin conflicts.",
  },
];

export const HomeProstackSection: React.FC<HomeProstackSectionProps> = () => {
  return (
    <section
      id="prostack"
      className="relative w-full bg-white text-[#202B61] select-none py-12 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 font-sans scroll-mt-24 border-t border-slate-200/80"
    >
      <div className="relative max-w-[1400px] w-full mx-auto space-y-8 sm:space-y-10 text-left">
        
        {/* ── TOP: Prostack Brand Logo + Direct Narrative ── */}
        <div className="space-y-3 max-w-3xl text-left">
          <a
            href="https://prostack.arkanet.ae/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block group"
          >
            <Image
              src="/assets/images/prostack-logo-navy.png"
              alt="Prostack Logo"
              width={200}
              height={38}
              className="h-7 sm:h-8 w-auto object-contain group-hover:opacity-85 transition-opacity"
              priority
            />
          </a>

          <p className="section-desc max-w-3xl text-pretty">
            A unified platform to build high-performance websites, manage headless commerce, and scale digital operations in one connected workspace without plugin chaos.
          </p>
        </div>

        {/* ── 3 CLEAN OPEN EDITORIAL COLUMNS (4PX BOX CARDS ON MOBILE, FRAMELESS ON DESKTOP) ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 max-md:gap-3 md:gap-10 lg:gap-12 text-left pt-2">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="flex flex-col justify-between max-md:p-4 max-md:rounded-[4px] max-md:border max-md:border-slate-200/90 max-md:bg-slate-50/60"
              >
                <div>
                  {/* Icon + Title (inline on mobile, stacked on md+) */}
                  <div className="max-md:flex max-md:items-center max-md:gap-3">
                    <div className="max-md:w-9 max-md:h-9 max-md:rounded-[4px] max-md:bg-white max-md:border max-md:border-slate-200/80 max-md:flex max-md:items-center max-md:justify-center max-md:shrink-0 text-[#202B61] md:mb-5">
                      <Icon className="w-4 h-4 md:w-8 md:h-8 stroke-[1.5]" />
                    </div>

                    <div>
                      <h3 className="font-heading font-bold text-[16px] md:text-xl text-[#202B61] leading-snug">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  {/* Editorial Narrative Paragraph */}
                  <div className="max-md:mt-2 md:mt-5 md:min-h-[5.85rem] flex items-start">
                    <p className="font-sans text-[13px] sm:text-[14px] xl:text-[14.5px] text-[#202B61]/80 md:text-[#202B61]/85 leading-[1.55] md:leading-[1.65] font-normal text-pretty max-md:line-clamp-3 md:line-clamp-4">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── BOTTOM: Explore Prostack Link ── */}
        <div className="pt-2 md:pt-6 flex justify-start md:justify-end">
          <a
            href="https://prostack.arkanet.ae/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-sans text-xs sm:text-sm font-semibold text-[#202B61] hover:text-[#202B61] transition-colors"
          >
            <span>Explore Prostack</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform text-[#202B61] group-hover:text-[#202B61]" />
          </a>
        </div>

      </div>
    </section>
  );
};
