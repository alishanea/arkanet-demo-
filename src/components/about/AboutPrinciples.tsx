"use client";

import React from "react";
import { Shield, Cpu, Zap, Layers } from "lucide-react";

const PILLARS = [
  {
    icon: Layers,
    title: "Engineering Discipline",
    desc: "We use code reviews, automated testing, and accessible design patterns to make software reliable and easier to maintain.",
  },
  {
    icon: Cpu,
    title: "Clear, Iterative Delivery",
    desc: "We map real workflows first, then deliver in clear stages with regular progress updates and room for feedback.",
  },
  {
    icon: Zap,
    title: "Security by Design",
    desc: "We plan permissions, data protection, and secure integrations from the start of each project.",
  },
  {
    icon: Shield,
    title: "Long-Term Support",
    desc: "We stay involved after launch to maintain the platform, resolve issues, and adapt it as needs change.",
  },
];

export function AboutPrinciples() {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-200/80 text-left select-none overflow-hidden font-sans">
      <div className="max-w-[1400px] mx-auto space-y-6 sm:space-y-12">
        {/* Section Heading & Subtitle */}
        <div className="max-w-3xl space-y-2.5 text-left">
          <h2 className="section-h2">
            Our Core Operating Principles
          </h2>
          <p className="section-desc max-w-2xl">
            How we approach every architectural decision, engineering sprint, and client commitment
          </p>
        </div>

        {/* Frameless Editorial Grid */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isLeftColumn = idx % 2 === 0;
              const isTopRow = idx < 2;

              return (
                <div
                  key={pillar.title}
                  className={`space-y-2.5 sm:space-y-3 text-left ${
                    isTopRow ? "pt-1 sm:pt-4 pb-5 sm:pb-10" : "py-5 sm:py-10"
                  } ${
                    isLeftColumn
                      ? "md:pr-10 lg:pr-14 md:border-r md:border-slate-200/80"
                      : "md:pl-10 lg:pl-14"
                  } ${
                    isTopRow
                      ? "border-b border-slate-200/80"
                      : idx === 2
                      ? "border-b md:border-b-0 border-slate-200/80"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[#202B61] stroke-[2] shrink-0" />
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#202B61] tracking-tight">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="font-sans text-sm sm:text-[15px] text-[#202B61]/85 leading-[1.65] font-normal pl-8">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
