"use client";

import React from "react";
import { motion } from "framer-motion";

const STATS = [
  {
    number: "15+",
    label: "Years of Experience",
    detail: "Technology innovation, digital architecture and scalable software.",
  },
  {
    number: "Dubai",
    label: "Global Headquarters",
    detail: "Business Bay, Dubai, delivering across the UAE and globally.",
  },
  {
    number: "100%",
    label: "In-House Engineering",
    detail: "No third-party contracting. One team owns your entire codebase.",
  },
  {
    number: "5+",
    label: "Industry Verticals",
    detail: "Including hospitality, IT, e-commerce, government and business services.",
  },
];

/**
 * About → "Who we are"
 * Same height rules as the home "Digital Innovation Company" section: copy left, four stats right.
 */
export function AboutWhoWeAre() {
  return (
    <section
      id="about-story"
      className="relative w-full bg-[#202B61] text-white text-left select-none border-t border-b border-[#253272] overflow-hidden font-sans antialiased scroll-mt-28 sm:scroll-mt-36"
    >
      <div className="relative max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-16 items-center">
        {/* ── LEFT: story ── */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
          <h2 className="text-white !text-white">
            A team for complex digital work
          </h2>

          <p className="text-white/80">
            From discovery through launch and ongoing support, our product, design, and engineering teams work with clients to turn business needs into dependable digital systems. Our Dubai office and Kerala engineering center support projects across the UAE and international markets.
          </p>

          <blockquote>
            <p className="text-white/80">
              Our mission is to make technology useful in the day-to-day work of the businesses we serve, through reliable software, clear collaboration, and support beyond launch.
            </p>
          </blockquote>
        </div>

        {/* ── RIGHT: 2×2 stats, plain text ── */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-7 sm:gap-y-10">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col border-t border-white/20 pt-4 sm:pt-5"
            >
              <div className="font-extrabold text-white tracking-tight leading-none text-[clamp(1.75rem,3vw,2.75rem)]">
                {stat.number}
              </div>
              <h3 className="mt-2 sm:mt-3 text-white !text-white">{stat.label}</h3>
              <p className="mt-1 text-white/65 hidden sm:block">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
