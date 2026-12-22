"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { ArrowUpRight } from "lucide-react";

import { Footer } from "@/components/layout/Footer";
import { ContactFormModal } from "@/components/modals/ContactFormModal";
import { AboutCTA } from "@/components/about/AboutCTA";
import { CAPABILITIES_DATA } from "@/lib/capabilitiesData";

import { PRACTICE_METRICS, DEFAULT_METRICS, PRACTICE_TECH, DEFAULT_TECH } from "@/lib/capabilitiesMetricsData";

export default function CapabilityDetailPage() {
  const params = useParams();
  const slug = (params?.slug as string) || "website-development";
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  // Fallback to website-development if slug not found
  const data = CAPABILITIES_DATA[slug] || CAPABILITIES_DATA["website-development"];

  // Dedicated, content-connected background image for each capability
  const heroBg = data.bgImage || data.heroImages?.center;

  const metrics = PRACTICE_METRICS[slug] || DEFAULT_METRICS;
  const techChips = PRACTICE_TECH[slug] || DEFAULT_TECH;
  const isCrm = slug === "crm";
  const heroSubtitleLayout = data.slug === "website-development"
    ? "max-w-[34ch]"
    : `max-w-2xl lg:max-w-3xl ${isCrm ? "" : "line-clamp-2"}`;
  const crmInquiryUrl = "mailto:sales@arkanet.ae?subject=CRM%20project%20inquiry";
  const openCapabilityInquiry = () => {
    if (isCrm) {
      window.location.href = crmInquiryUrl;
    } else {
      openContact();
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#202B61] selection:bg-[#202B61] selection:text-white overflow-x-hidden font-sans pt-20 sm:pt-24 lg:pt-28">
      <ContactFormModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />

      {/* ── SECTION 1: HERO SECTION WITH CLEAN WHITE BACKGROUND & FULL-VISIBILITY SHOWCASE ── */}
      <section className="relative w-full flex flex-col justify-center overflow-hidden bg-white text-[#202B61] pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-14 lg:pb-16 px-4 sm:px-8 lg:px-12 border-b border-slate-200/80 text-left">
        {/* Dedicated Content-Connected Background Showcase Image */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] xl:w-[56%] z-0 overflow-hidden pointer-events-none select-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={slug}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1.0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative w-full h-full"
            >
              {heroBg && (
                <img
                  src={heroBg}
                  alt={`${data.title} Background Showcase`}
                  className="hero-bg-blend w-full h-full object-cover object-center lg:object-right brightness-[1.02] contrast-[1.05]"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Precision Gradient Blends into white while keeping right image crisp & bright */}
          <div
            className="absolute inset-0 pointer-events-none z-[1] hidden lg:block"
            style={{
              background:
                "linear-gradient(to right, #fff 0%, rgba(255,255,255,0.92) 22%, rgba(255,255,255,0.6) 38%, rgba(255,255,255,0.2) 52%, rgba(255,255,255,0) 64%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/75 lg:hidden pointer-events-none z-[1]" />
        </div>

        {/* Foreground Content: Fill the screen width, Left Aligned to 1400px Grid (Flush with Logo) */}
        <div className="relative z-10 max-w-[1400px] mx-auto w-full my-auto text-left">
          {/* Headline & Subtitle */}
          <div className="max-w-3xl lg:max-w-4xl xl:max-w-5xl text-left">
            <div className="space-y-4 sm:space-y-5 flex flex-col justify-start min-h-[170px] sm:min-h-[190px] lg:min-h-[210px]">
              <h1 className="hero-h1 font-heading font-extrabold text-3xl sm:text-4xl lg:text-[44px] xl:text-[52px] text-[#202B61] tracking-tight leading-[1.12]">
                <span className="block lg:whitespace-nowrap">{data.title}</span>
                <span className="block text-[#202B61] lg:whitespace-nowrap">{data.highlightText}</span>
              </h1>

              {data.subtitle && (
                <p className={`hero-sub font-sans font-medium text-[#202B61]/85 leading-relaxed ${heroSubtitleLayout}`}>
                  {data.subtitle}
                </p>
              )}
            </div>
          </div>

          {/* Quick Capability Practice Switcher (Desktop/Tablet only) */}
          <div className="hidden sm:block pt-4 sm:pt-5 lg:pt-6 w-full max-w-full">
            <div className="flex items-center flex-wrap xl:flex-nowrap gap-1.5 sm:gap-2 xl:gap-2.5 w-full">
              {[
                { name: "Web & SaaS", slug: "website-development" },
                { name: "CRM", slug: "crm" },
                { name: "Mobile Apps", slug: "mobile-app-development" },
                { name: "Applied AI", slug: "applied-ai-ml" },
                { name: "Cloud & DevOps", slug: "cloud-devops-hosting" },
                { name: "UI/UX Design", slug: "graphic-design" },
                { name: "Marketing", slug: "digital-marketing" },
                { name: "Automation", slug: "business-automation" },
                { name: "WhatsApp", slug: "whatsapp-social-commerce-automation" },
                { name: "ERP Systems", slug: "erp-business-management" },
              ].map((cap) => {
                const isActive = slug === cap.slug;
                return (
                  <Link
                    key={cap.slug}
                    href={`/capabilities/${cap.slug}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`shrink-0 whitespace-nowrap px-2.5 sm:px-2.5 xl:px-3 py-1.5 rounded-[4px] shadow-none text-[11px] sm:text-[11.5px] xl:text-xs font-semibold uppercase tracking-wide transition-all duration-200 ${isActive
                      ? "bg-[#202B61] text-white border border-[#202B61]"
                      : "bg-white/90 text-[#202B61]/80 hover:bg-white hover:text-[#202B61] border border-[#202B61]/15 hover:border-[#202B61]/30"
                      }`}
                  >
                    {cap.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: OPEN HIGHLIGHTS GRID ── */}
      <section className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 text-left bg-white font-sans">
        <div className="max-w-[1400px] mx-auto space-y-8 sm:space-y-10 lg:space-y-12">
          <div className="w-full border-b border-slate-200/80 pb-6 sm:pb-8">
            <div className="max-w-3xl space-y-3">
              <h2 className="section-h2 whitespace-pre-line">
                {data.section2Headline}
              </h2>
              <p className="section-desc max-w-2xl">
                {data.section2Subtitle}
              </p>
            </div>
          </div>

          {/* 4-Column Open Editorial Structure (4px box cards on mobile, stacked on sm+) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-sm:gap-3 sm:gap-10 lg:gap-12 items-start">
            {data.highlights.map((item, idx) => {
              const IconComp = (LucideIcons as Record<string, any>)[item.icon] || LucideIcons.Award;
              return (
                <div
                  key={idx}
                  className="flex flex-col text-left max-sm:p-4 max-sm:rounded-[4px] max-sm:border max-sm:border-slate-200/90 max-sm:bg-slate-50/60 sm:space-y-3.5"
                >
                  {/* Icon + Title (inline on mobile, stacked on sm+) */}
                  <div className="max-sm:flex max-sm:items-center max-sm:gap-3 sm:space-y-3.5">
                    <div className="max-sm:w-9 max-sm:h-9 max-sm:rounded-[4px] max-sm:bg-white max-sm:border max-sm:border-slate-200/80 max-sm:flex max-sm:items-center max-sm:justify-center text-[#202B61] shrink-0">
                      <IconComp className="w-4 h-4 sm:w-10 sm:h-10 stroke-[1.6] sm:stroke-[1.4]" />
                    </div>

                    <h4 className="font-heading font-bold text-[16px] sm:text-[19px] text-[#202B61] leading-snug tracking-tight sm:pt-1">
                      {item.title}
                    </h4>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#202B61]/80 font-normal leading-relaxed max-sm:mt-2.5">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: FEATURE ROWS WITH CLEAN ARCHITECTURAL CARD SEPARATION ── */}
      <section className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 border-t border-slate-200/80 text-left bg-white font-sans">
        <div className="max-w-[1400px] mx-auto space-y-8 sm:space-y-10 lg:space-y-12">

          {/* Structured Section Header for Clear Context & Visual Buffer */}
          <div className="w-full border-b border-slate-200/80 pb-6 sm:pb-8">
            <div className="max-w-3xl space-y-3">
              <h2 className="section-h2">
                {data.featureSectionHeadline || "Architecture & Core Execution"}
              </h2>
              <p className="section-desc max-w-2xl">
                {data.featureSectionSubtitle || "Engineered modules and production workflows tailored for high availability, security, and seamless user experiences."}
              </p>
            </div>
          </div>

          {/* Alternating Editorial Showcase Pattern with Clean Architectural Separation */}
          <div className="space-y-6 sm:space-y-8">
            {data.featureRows.map((row, idx) => {
              const rowNum = String(idx + 1).padStart(2, "0");
              const isImageRight = row.imagePosition ? row.imagePosition === "right" : idx % 2 === 1;

              return (
                <div
                  key={idx}
                  className="grid items-center overflow-hidden rounded-[4px] border border-slate-200/90 bg-white text-left lg:grid-cols-2"
                >
                  <div className={`space-y-4 p-6 sm:p-8 lg:p-10 ${isImageRight ? "lg:pr-6" : "lg:order-2 lg:pl-6"}`}>
                    {/* Metric / Index Badge */}
                    <div className="flex items-center gap-2.5">
                      <span className="font-heading font-black text-xs sm:text-sm text-[#202B61]/50 tracking-wider">
                        #{rowNum}
                      </span>
                      <span className="h-3 w-[1px] bg-slate-200" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#202B61]/70">
                        {data.title}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#202B61] tracking-tight leading-snug">
                      {row.title}
                    </h3>

                    <p className="font-sans text-sm sm:text-base text-[#202B61]/80 font-normal leading-relaxed">
                      {row.description}
                    </p>

                    {/* Bottom Row: Tech Chips on left & Simple Arrow on right */}
                    <div className="pt-2 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs">
                        {techChips.slice(0, 3).map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="font-sans text-[10px] sm:text-[11px] font-medium text-[#202B61]/80 bg-slate-100/90 px-2.5 py-1 rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Simple Arrow (No circle, aligned to the right) */}
                      <button
                        type="button"
                        onClick={openCapabilityInquiry}
                        aria-label={isCrm ? `Email about ${row.title}` : "Consult on this architecture"}
                        className="text-[#202B61] hover:text-[#202B61]/70 transition-colors p-1 group cursor-pointer shrink-0"
                      >
                        <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>

                  <div className={`relative order-first self-stretch bg-slate-100 before:block before:aspect-[16/10] lg:before:aspect-[3/2] ${isImageRight ? "lg:order-none" : ""}`}>
                    <img
                      src={row.image}
                      alt={row.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: 3-COLUMN PRACTICE-AWARE METRICS IMPACT STRIP ── */}
      <section className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 bg-white border-y border-slate-200/80 text-left font-sans">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {metrics.map((metric, mIdx) => (
              <div
                key={mIdx}
                className="p-6 sm:p-7 rounded-[4px] bg-white border border-slate-200/90 shadow-none space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#202B61]">
                    {metric.stat}
                  </div>
                  <div className="font-sans font-semibold text-sm text-[#202B61] mt-1">
                    {metric.label}
                  </div>
                </div>
                <p className="font-sans text-sm text-[#202B61]/80 leading-relaxed font-normal">
                  {metric.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: TECH SHOWCASE CARD WITH PRACTICE-SPECIFIC CHIPS ── */}
      <section className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 text-left bg-white border-t border-slate-200/80 font-sans">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid items-center overflow-hidden rounded-[4px] border border-slate-200/90 bg-white text-[#202B61] md:grid-cols-2">
            <div className="space-y-6 p-8 sm:p-12 md:pr-5 lg:p-16 lg:pr-7">
              <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#202B61] tracking-tight leading-tight">
                {data.techShowcase?.title || "Enterprise Architecture & Production Tooling"}
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#202B61]/80 font-normal leading-relaxed max-w-xl">
                {data.techShowcase?.description || data.subtitle}
              </p>

              {/* Tech Chips with Hover Reaction & Radius < 5 */}
              <div className="flex flex-wrap gap-2 pt-2">
                {techChips.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-[4px] shadow-none bg-white border border-slate-200 hover:border-slate-300 text-[#202B61]/80 hover:text-[#202B61] text-xs font-medium font-sans transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={openCapabilityInquiry}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#202B61] text-white hover:bg-[#202B61] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-none font-sans"
                >
                  <span>{isCrm ? data.finalCtaText : "Discuss Architecture"}</span>
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            <div className="relative order-first self-stretch bg-slate-100 before:block before:aspect-[16/10] md:order-none">
              <img
                src={data.techShowcase?.image || data.heroImages.center}
                alt={data.techShowcase?.title || "Tech Architecture"}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: CLOSING CTA SECTION ── */}
      <AboutCTA onOpenBooking={openCapabilityInquiry} />

      {/* ── SECTION 7: FOOTER ── */}
      <Footer onOpenBooking={openContact} />
    </main>
  );
}
