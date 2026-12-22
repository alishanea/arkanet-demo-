"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkDetailModal, WorkProjectDetail } from "@/components/modals/WorkDetailModal";
import { PROJECT_DETAILS_MAP, WORK_PROJECTS } from "@/lib/workData";

interface WhatsNewSectionProps {
  onOpenBooking?: () => void;
}

const FEATURED_PRESENTATION = [
  {
    id: "sillage-luxury-perfumery",
    category: "Haute Parfumerie",
    title: "SIGNATURE by Sillage d'Orient",
    titleLine1: "SIGNATURE",
    titleLine2: "by Sillage d'Orient",
    description: "A fragrance discovery storefront with a tailored international shopping experience.",
    outerImage: "/assets/images/works/sillage-campaign-hero.png",
    innerImage: "/assets/images/works/sillage-showcase.png",
  },
  {
    id: "elixir-luxury-perfumery",
    category: "Luxury Fragrances",
    title: "Elixir Beauty: Dubai Luxury Artistic Fragrances",
    titleLine1: "Elixir Beauty",
    titleLine2: "Artistic Perfumery",
    description: "A Dubai fragrance boutique with curated collections, local delivery, and regional payments.",
    outerImage: "/assets/images/works/elixir-campaign-hero.png",
    innerImage: "/assets/images/works/elixir-showcase.png",
  },
  {
    id: "ai-mobility-platform",
    category: "AI Mobility",
    title: "AI Mobility & Smart Parking",
    titleLine1: "AI Mobility",
    titleLine2: "& Smart Parking",
    description: "Connected sensors and computer vision help drivers find available parking spaces.",
    outerImage: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop",
    innerImage: "https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "healthcare-bigdata-platform",
    category: "Clinical Analytics",
    title: "Healthcare Big Data Lake & Hospital Clinical Analytics",
    titleLine1: "Healthcare Data Lake",
    titleLine2: "& Clinical Analytics",
    description: "A clinical data platform brings records together to support earlier risk detection.",
    outerImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
    innerImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop",
  },
] as const;

const FEATURED_PROJECTS: WorkProjectDetail[] = FEATURED_PRESENTATION.map((featured) => {
  const project = WORK_PROJECTS.find((item) => item.id === featured.id);
  const detail = PROJECT_DETAILS_MAP[featured.id];

  if (!project || !detail) {
    throw new Error(`Featured project data is missing for ${featured.id}`);
  }

  return {
    ...featured,
    image: project.image,
    gallery: detail.gallery ?? project.gallery,
    liveUrl: project.liveUrl ?? detail.liveUrl,
    detail,
  };
});

export const WhatsNewSection: React.FC<WhatsNewSectionProps> = ({ onOpenBooking }) => {
  const [selectedProject, setSelectedProject] = useState<WorkProjectDetail | null>(null);

  return (
    <section
      id="work"
      className="relative w-full bg-white py-12 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 select-none font-sans scroll-mt-24 border-t border-slate-200/80"
    >
      <div className="max-w-[1400px] w-full mx-auto space-y-8 sm:space-y-10">
        
        {/* ── 1. CLEAN EDITORIAL SECTION HEADER (NO TOP/BOTTOM DIVIDER LINES) ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 sm:pb-3">
          <div className="space-y-2.5 max-w-3xl lg:max-w-4xl text-left">
            <h2 className="section-h2">
              Selected Work &amp; Case Studies
            </h2>
            <p className="section-desc max-w-3xl lg:max-w-4xl text-pretty">
              Explore how we design, build, and deploy production digital systems that solve real operational&nbsp;friction.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#202B61] hover:text-[#202B61]/75 transition-colors shrink-0 group self-start sm:self-end pb-1"
          >
            <span>See all work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* ── 2. PROPORTIONAL 4-COLUMN PROJECT GRID WITH HARMONIOUS SIZING & SPACING ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-sm:gap-y-4 sm:-mx-4 lg:-mx-5 sm:gap-y-10 lg:gap-y-0 items-stretch">
          {FEATURED_PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className={`flex flex-col justify-between h-full w-full max-sm:p-4 max-sm:rounded-[4px] max-sm:border max-sm:border-slate-200/90 max-sm:bg-slate-50/60 sm:px-4 lg:px-5 sm:border-b-0 sm:pb-0 ${
                /* Desktop (4-cols): pure centered vertical divider lines between columns */
                idx < 3 ? "lg:border-r lg:border-slate-200/80" : "lg:border-r-0"
              } ${
                /* Tablet (2-cols): vertical divider line between left and right column */
                idx % 2 === 0
                  ? "sm:border-r sm:border-slate-200/80"
                  : "sm:border-r-0"
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-label={`View case study: ${project.title}`}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group flex flex-col justify-between h-full w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-[#202B61] focus-visible:ring-offset-4 rounded-[4px] transition-transform duration-200"
              >
                {/* Clean Aspect Ratio Image with Balanced Proportions */}
                <div className="relative w-full aspect-[16/10.5] rounded-[4px] overflow-hidden bg-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] shrink-0">
                  <Image
                    src={project.outerImage || project.image || "/assets/images/webdevelopmentone.webp"}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Refined Typography Stack: Reduced Eyebrow, Elegant Title, Balanced Body */}
                <div className="pt-4 sm:pt-4.5 flex flex-col flex-1">
                  {/* Category Eyebrow Label (Reduced size, refined tracking, subtle contrast) */}
                  <div className="h-4 flex items-center mb-1.5">
                    <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#202B61]/70 font-sans leading-none">
                      {project.category}
                    </p>
                  </div>

                  {/* Project Headline: Crisp essential title */}
                  <div className="min-h-[2.85rem] sm:h-[3.1rem] lg:h-[3.25rem] flex items-start mb-2">
                    <h3 className="font-heading font-bold text-base sm:text-[17px] lg:text-[18px] text-[#202B61] leading-[1.28] tracking-tight">
                      <span className="block truncate">{project.titleLine1 || project.title}</span>
                      <span className="block truncate">{project.titleLine2}</span>
                    </h3>
                  </div>

                  {/* Body Description: Clean, essential data */}
                  <div className="min-h-[3.8rem] sm:min-h-[4rem] flex items-start pb-1">
                    <p className="font-sans text-[13px] sm:text-[13.5px] lg:text-[14px] text-[#202B61]/80 leading-[1.6] font-normal text-pretty line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Case Study Modal */}
      <WorkDetailModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
        allProjects={FEATURED_PROJECTS}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />
    </section>
  );
};
