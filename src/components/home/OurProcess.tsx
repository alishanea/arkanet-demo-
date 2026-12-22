"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface OurProcessProps {
  onOpenBooking?: () => void;
}

interface ProcessStep {
  key: string;
  stepNumber: string;
  title: string;
  body: string;
  image: string;
  deliverables: string[];
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    key: "understand",
    stepNumber: "01",
    title: "Understand",
    body: "We listen closely to your commercial objectives, technical constraints, and key user outcomes before writing any line of code.",
    image: "/assets/images/process-understand.jpg",
    deliverables: [
      "Goals & Scope Baseline",
      "Technical Architecture",
      "User Journey Mapping",
    ],
  },
  {
    key: "architect",
    stepNumber: "02",
    title: "Architect",
    body: "We translate your goals into a definitive technical roadmap with scope, component hierarchy, and systems architecture decisions made upfront.",
    image: "/assets/images/process-architect.jpg",
    deliverables: [
      "Interactive Wireframes",
      "System Specifications",
      "Delivery Roadmap",
    ],
  },
  {
    key: "deliver",
    stepNumber: "03",
    title: "Deliver",
    body: "Our engineering team executes with transparent two-week sprints, continuous integration, and rigorous automated quality assurance.",
    image: "/assets/images/process-deliver.jpg",
    deliverables: [
      "Live Preview Builds",
      "Automated QA Testing",
      "Zero-Downtime Launch",
    ],
  },
  {
    key: "sustain",
    stepNumber: "04",
    title: "Sustain",
    body: "Delivery begins the partnership through continuous monitoring, proactive maintenance, and ongoing optimization.",
    image: "/assets/images/process-sustain.jpg",
    deliverables: [
      "24/7 Live Monitoring",
      "Infrastructure Scale",
      "Continuous Support",
    ],
  },
];

const ProcessCard: React.FC<{ step: ProcessStep; index: number; total: number }> = ({ step, index }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const cardScale = useTransform(scrollYProgress, [0, 1], [0.96 + index * 0.01, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], [15, 0]);

  return (
    <div
      ref={containerRef}
      className="sm:sticky transition-all duration-300"
      style={isMobile ? undefined : { top: `calc(5.5rem + ${index * 1.5}rem)` }}
    >
      <motion.div
        style={isMobile ? undefined : { scale: cardScale }}
        className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4 sm:gap-6 lg:gap-10 xl:gap-12 items-center rounded-[4px] bg-white text-[#202B61] p-4 sm:p-10 lg:p-12 border border-slate-200/90 max-sm:shadow-[0_2px_10px_rgba(32,43,97,0.04)] shadow-none origin-top"
      >
        {/* Left Column (Below image on mobile, left on desktop) */}
        <motion.div
          style={{ y: textY }}
          className="flex flex-col justify-between space-y-3 sm:space-y-7"
        >
          {/* Top: Large Step Number (sm+ only; inline next to title on mobile) */}
          <div className="hidden sm:block">
            <span className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#202B61]/25 select-none leading-none tracking-tight block">
              {step.stepNumber}
            </span>
          </div>

          {/* Title & Description */}
          <div className="space-y-1.5 sm:space-y-3">
            <h3 className="process-card-title text-[#202B61] flex items-baseline gap-2.5 sm:block">
              <span className="sm:hidden font-heading text-lg font-extrabold text-[#202B61]/30 select-none leading-none tracking-tight">
                {step.stepNumber}
              </span>
              <span>{step.title}</span>
            </h3>
            <p className="section-desc max-w-xl lg:max-w-2xl max-sm:text-[13px] max-sm:leading-[1.55] max-sm:line-clamp-3">
              {step.body}
            </p>
          </div>

          {/* Key Deliverables Section (Compact hairline dividers on mobile, 3-col divider strip on sm+) */}
          <div className="pt-2 sm:pt-5 max-sm:border-t max-sm:border-slate-200/80">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 sm:pt-1">
              {step.deliverables.map((item, itemIdx) => {
                return (
                  <div
                    key={itemIdx}
                    className={`flex items-center py-2 sm:py-0 ${
                      itemIdx === 0
                        ? "sm:pr-4 lg:pr-6 max-sm:pt-0"
                        : itemIdx === 1
                        ? "sm:px-4 lg:px-6"
                        : "sm:pl-4 lg:pl-6 max-sm:pb-0"
                    }`}
                  >
                    <span className="font-sans text-xs sm:text-[13px] lg:text-sm font-semibold text-[#202B61] leading-snug sm:leading-none tracking-tight whitespace-nowrap overflow-hidden text-ellipsis block">
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Image (Top on mobile, right on desktop) */}
        <div className="order-first lg:order-last relative aspect-[16/9] sm:aspect-[16/11] lg:aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-slate-100 border border-slate-200/80">
          <img
            src={step.image}
            alt={step.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
};

export const OurProcess: React.FC<OurProcessProps> = () => {
  return (
    <section
      id="our-process"
      className="relative w-full bg-[#f4f6fb] text-[#202B61] py-12 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 select-none border-t border-slate-200/80"
    >
      <div className="max-w-[1400px] mx-auto space-y-8 sm:space-y-10">
        {/* Section Heading */}
        <div className="w-full">
          <div className="w-full text-left space-y-4 max-w-4xl">
            <h2 className="section-h2 text-balance mb-3">
              Our Process
            </h2>
            <p className="section-desc max-w-4xl text-pretty mt-2">
              We build technology partnerships designed to last, not projects designed to end at handoff. Every engagement is shaped around one principle: the right technology environment is secure, dependable, and built to your&nbsp;specifications.
            </p>
          </div>
        </div>

        {/* Stacked Cards Container */}
        <div className="flex flex-col gap-6 sm:gap-10 relative">
          {PROCESS_STEPS.map((step, index) => (
            <ProcessCard
              key={step.key}
              step={step}
              index={index}
              total={PROCESS_STEPS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
