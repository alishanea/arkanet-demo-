"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Layout,
  Smartphone,
  Cpu,
  Cloud,
  type LucideIcon,
} from "lucide-react";

export interface InteractiveShowcaseGridProps {
  onOpenBooking?: () => void;
}

interface CapabilityCard {
  id: string;
  title: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: "ui-ux",
    title: "UI/UX Product Design & Rapid Prototyping",
    titleLine1: "UI/UX Product Design",
    titleLine2: "& Rapid Prototyping",
    description:
      "Human-centric user research, high-fidelity design systems, and rapid interactive prototypes engineered to maximize conversion and user\u00A0engagement.",
    href: "/capabilities/graphic-design",
    icon: Layout,
  },
  {
    id: "web-mobile",
    title: "High-Performance Web & Mobile Engineering",
    titleLine1: "High-Performance Web",
    titleLine2: "& Mobile Engineering",
    description:
      "Modern Next.js web applications, client portals, and native iOS & Android apps engineered for enterprise scale, speed, and 99.9%\u00A0uptime.",
    href: "/capabilities/website-development",
    icon: Smartphone,
  },
  {
    id: "applied-ai",
    title: "Applied Machine Learning & AI Systems",
    titleLine1: "Applied Machine",
    titleLine2: "Learning & AI Systems",
    description:
      "Custom predictive intelligence models, fine-tuned LLMs, and real-time inference pipelines trained on private enterprise data to automate decision\u00A0making.",
    href: "/capabilities/applied-ai-ml",
    icon: Cpu,
  },
  {
    id: "cloud-cybersecurity",
    title: "Cloud Infrastructure & Enterprise Security",
    titleLine1: "Cloud Infrastructure",
    titleLine2: "& Enterprise Security",
    description:
      "Resilient multi-region cloud architectures, automated CI/CD deployment pipelines, and zero-trust security postures guaranteeing high\u00A0availability.",
    href: "/capabilities/cloud-devops-hosting",
    icon: Cloud,
  },
];

export const InteractiveShowcaseGrid: React.FC<InteractiveShowcaseGridProps> = () => {
  return (
    <section
      id="capabilities"
      className="relative w-full bg-white px-4 sm:px-8 lg:px-12 py-12 sm:py-14 lg:py-16 select-none border-t border-slate-200/80 overflow-hidden font-sans scroll-mt-24"
    >
      <div className="max-w-[1400px] w-full mx-auto space-y-8 sm:space-y-10">
        {/* ── 1. CLEAN SECTION HEADER ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl text-left">
            <h2 className="section-h2 text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#202B61] leading-snug">
              Full–Stack Engineering &amp; Applied AI Capabilities
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#202B61]/85 leading-relaxed font-normal max-w-2xl text-pretty">
              We identify where modern technology and AI create genuine value in your operation, then engineer scalable digital products built to perform.
            </p>
          </div>
          <Link
            href="/capabilities"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#202B61] hover:text-[#202B61]/75 transition-colors shrink-0 group self-start sm:self-end pb-1"
          >
            <span>Explore all capabilities</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* ── 2. 4 OPEN EDITORIAL CAPABILITY COLUMNS (4PX BOX CARDS ON MOBILE, COLUMNS ON DESKTOP) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-md:gap-3 w-full pt-4">
          {CAPABILITY_CARDS.map((card, idx) => {
            const Icon = card.icon;

            // Symmetrical border and equal padding across all columns (md+ only)
            const borderClasses =
              idx === 0
                ? "md:border-t-0"
                : idx === 1
                ? "md:border-t-0 md:border-l lg:border-l md:border-slate-200"
                : idx === 2
                ? "md:border-t md:border-l-0 lg:border-t-0 lg:border-l md:border-slate-200"
                : "md:border-t md:border-l lg:border-t-0 lg:border-l md:border-slate-200";

            return (
              <Link
                key={card.id}
                href={card.href}
                className={`group flex flex-col justify-between cursor-pointer max-md:p-4 max-md:rounded-[4px] max-md:border max-md:border-slate-200/90 max-md:bg-slate-50/60 md:px-6 lg:px-5 xl:px-8 md:py-8 lg:py-6 ${borderClasses}`}
              >
                <div>
                  {/* Icon + Title (inline on mobile, stacked on md+) */}
                  <div className="max-md:flex max-md:items-center max-md:gap-3">
                    <div className="w-9 h-9 md:w-11 md:h-11 rounded-[4px] bg-white md:bg-slate-50 border border-slate-200/80 flex items-center justify-center text-[#202B61] shrink-0 md:mb-6">
                      <Icon className="w-4 h-4 md:w-5 md:h-5 stroke-[1.6]" />
                    </div>

                    <div className="md:min-h-[3.25rem] lg:min-h-[3.4rem] flex items-start md:mb-3.5">
                      <h3 className="font-heading font-bold text-[16px] md:text-lg xl:text-[19px] text-[#202B61] leading-[1.3]">
                        <span className="block">{card.titleLine1}</span>
                        <span className="block">{card.titleLine2}</span>
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="md:min-h-[5.85rem] flex items-start max-md:mt-2">
                    <p className="font-sans text-[13px] sm:text-[13.5px] xl:text-[14px] text-[#202B61]/80 md:text-[#202B61]/85 leading-[1.55] md:leading-[1.62] font-normal text-pretty max-md:line-clamp-3">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Action: Frameless inline "Learn more →" */}
                <div className="pt-3 mt-3 md:pt-6 md:mt-8 border-t border-slate-200/70 md:border-slate-100 flex items-center">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#202B61]">
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2] group-hover:translate-x-1.5 transition-transform duration-200" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
