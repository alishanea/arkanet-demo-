"use client";

import React from "react";

interface HeroSectionProps {
  onOpenBooking?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section
      id="home"
      className="relative w-full h-[100vh] h-[100dvh] flex flex-col justify-center items-center bg-[#f6f7fb] text-[#202B61] select-none py-12 sm:py-16 xl:py-16 px-4 sm:px-8 lg:px-12 overflow-hidden font-sans"
    >
      {/* ── STATIC ZERO-LAG HERO BACKGROUND IMAGE ── */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/images/bg/home-hero-bg.jpg"
          alt=""
          loading="eager"
          decoding="sync"
          className="w-full h-full max-xl:object-cover max-xl:object-[62%_bottom] max-xl:scale-[1.08] max-xl:origin-bottom max-xl:translate-y-[4%] xl:object-cover xl:object-center xl:scale-[1.08] xl:origin-top pointer-events-none"
        />

        {/* Architectural dot-matrix grid filling left & right sides */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(32,43,97,0.16) 1.4px, transparent 1.4px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 42% 38% at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,1) 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 42% 38% at 50% 50%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.85) 65%, rgba(0,0,0,1) 100%)",
          }}
        />

        {/* Soft center radial wash for crisp text readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 46% 30% at 50% 50%, rgba(246,247,251,0.72) 45%, transparent 100%)",
          }}
        />
      </div>

      {/* ── PURE EDITORIAL HEADLINE & SUBTITLE ── */}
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
