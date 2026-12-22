"use client";

import React from "react";

interface HeroSectionProps {
  onOpenBooking?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section
      id="home"
      className="relative w-full xl:h-[100vh] xl:h-[100dvh] flex flex-col justify-center items-center bg-[#f6f7fb] text-[#202B61] select-none py-12 sm:py-16 xl:py-16 px-4 sm:px-8 lg:px-12 overflow-hidden font-sans"
    >
      {/* ── STATIC ZERO-LAG HERO BACKGROUND IMAGE ── */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/images/bg/home-hero-bg.jpg"
          alt=""
          loading="eager"
          decoding="sync"
          className="w-full h-full max-xl:object-cover max-xl:object-[56%_bottom] max-xl:scale-[1.08] max-xl:origin-bottom max-xl:translate-y-[4%] xl:object-cover xl:object-center xl:scale-[1.08] xl:origin-top pointer-events-none"
        />

        {/* Architectural dot-matrix grid filling left & right sides */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(32, 43, 97, 0.16) 1.4px, transparent 1.4px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 42% 38% at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,1) 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 42% 38% at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,1) 100%)",
          }}
        />

        {/* Dotted circuit routes & nodes framing the left and right sides */}
        <svg
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Left-top dotted route + Code node */}
          <g opacity="0.55">
            <path
              d="M110 215 H275 C355 215 355 255 445 255"
              stroke="#202B61"
              strokeOpacity="0.32"
              strokeWidth="1.75"
              strokeDasharray="2 7"
            />
            <circle cx="445" cy="255" r="3.5" fill="#D42127" opacity="0.7" />
            <g transform="translate(82 215)">
              <circle r="32" stroke="#202B61" strokeOpacity="0.14" strokeWidth="1.2" />
              <circle r="25" fill="#202B61" fillOpacity="0.045" stroke="#202B61" strokeOpacity="0.45" strokeWidth="1.3" />
              <path d="M-7 -6 L-13 0 L-7 6 M7 -6 L13 0 L7 6 M2.5 -10 L-2.5 10" stroke="#202B61" strokeWidth="1.8" />
            </g>
          </g>

          {/* Left-bottom dotted route + Cloud node */}
          <g opacity="0.55">
            <path
              d="M145 585 H265 C330 585 330 540 420 540"
              stroke="#202B61"
              strokeOpacity="0.32"
              strokeWidth="1.75"
              strokeDasharray="2 7"
            />
            <circle cx="420" cy="540" r="3.5" fill="#D42127" opacity="0.7" />
            <g transform="translate(116 585)">
              <circle r="32" stroke="#202B61" strokeOpacity="0.14" strokeWidth="1.2" />
              <circle r="25" fill="#202B61" fillOpacity="0.045" stroke="#202B61" strokeOpacity="0.45" strokeWidth="1.3" />
              <path d="M-10 6 a6 6 0 0 1 1-12 a9.5 9.5 0 0 1 18 1 a6 6 0 0 1 1 11 H-10 M0 11 V-2 M-4 2 L0 -2 L4 2" stroke="#202B61" strokeWidth="1.8" />
            </g>
          </g>

          {/* Right-top dotted route + AI Chip node */}
          <g opacity="0.55">
            <path
              d="M995 295 C1065 295 1085 205 1190 205 H1295"
              stroke="#202B61"
              strokeOpacity="0.32"
              strokeWidth="1.75"
              strokeDasharray="2 7"
            />
            <circle cx="995" cy="295" r="3.5" fill="#202B61" opacity="0.65" />
            <g transform="translate(1324 205)">
              <circle r="32" stroke="#202B61" strokeOpacity="0.14" strokeWidth="1.2" />
              <circle r="25" fill="#202B61" fillOpacity="0.045" stroke="#202B61" strokeOpacity="0.45" strokeWidth="1.3" />
              <path d="M-10 -9 H10 V9 H-10 Z M-4 -4 H4 V4 H-4 Z M-4 -14 V-9 M4 -14 V-9 M-4 9 V14 M4 9 V14 M-15 -4 H-10 M-15 4 H-10 M10 -4 H15 M10 4 H15" stroke="#202B61" strokeWidth="1.75" />
            </g>
          </g>

          {/* Right-bottom dotted route + Security Shield node */}
          <g opacity="0.55">
            <path
              d="M1025 535 C1110 535 1135 565 1265 565"
              stroke="#202B61"
              strokeOpacity="0.32"
              strokeWidth="1.75"
              strokeDasharray="2 7"
            />
            <circle cx="1025" cy="535" r="3.5" fill="#202B61" opacity="0.65" />
            <g transform="translate(1294 565)">
              <circle r="32" stroke="#202B61" strokeOpacity="0.14" strokeWidth="1.2" />
              <circle r="25" fill="#202B61" fillOpacity="0.045" stroke="#202B61" strokeOpacity="0.45" strokeWidth="1.3" />
              <path d="M0 -13 Q5 -8.5 11 -8.5 V-1.5 Q11 8.5 0 14 Q-11 8.5 -11 -1.5 V-8.5 Q-5 -8.5 0 -13 Z M-5 0 L-1 4 L6 -3.5" stroke="#202B61" strokeWidth="1.8" />
            </g>
          </g>
        </svg>

        {/* Soft center radial wash for crisp text readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 46% 30% at 50% 50%, rgba(246,247,251,0.72) 45%, transparent 100%)",
          }}
        />
      </div>

      {/* ── PURE EDITORIAL HEADLINE & SUBTITLE (ZERO MICRO-ELEMENTS, ZERO WAVES, ZERO CLUTTER) ── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto text-center flex flex-col items-center justify-center pointer-events-none px-4 sm:px-8">
        <h1 className="hero-h1 text-[#202B61] text-center max-w-5xl sm:max-w-6xl mx-auto drop-shadow-[0_2px_20px_rgba(32,43,97,0.06)] leading-[1.12]">
          Architecting <span className="whitespace-nowrap">Next-Gen</span><br className="hidden sm:inline" />{" "}
          Digital Products &amp;&nbsp;Enterprise&nbsp;AI
        </h1>

        <p className="hero-sub font-medium text-[#202B61]/80 leading-relaxed max-w-2xl sm:max-w-3xl text-center mx-auto mt-6 sm:mt-7 text-pretty drop-shadow-[0_1px_8px_rgba(32,43,97,0.03)] text-base sm:text-lg lg:text-xl">
          We design and engineer high-performance web platforms, mobile apps, and automated AI systems that help ambitious businesses scale and lead their&nbsp;markets.
        </p>
      </div>
    </section>
  );
};
