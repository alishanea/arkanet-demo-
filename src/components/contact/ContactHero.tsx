"use client";

import React from "react";

export function ContactHero() {
  return (
    <section
      id="contact-hero"
      className="relative w-full xl:h-[100vh] xl:h-[100dvh] flex flex-col justify-center items-center bg-white text-[#202B61] select-none py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 border-b border-slate-200/80 overflow-hidden"
    >
      
      {/* -- CINEMATIC AMBIENT BACKGROUND -- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/images/bg/contact-hero.webp"
          alt="Arkanet Global Engineering Hubs"
          className="w-full h-full object-cover"
          loading="eager"
        />

        {/* Left-side balance: light dot grid fading out toward the globe */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[55%]"
          style={{
            backgroundImage: "radial-gradient(rgba(32,43,97,0.16) 1.4px, transparent 1.6px)",
            backgroundSize: "28px 28px",
            WebkitMaskImage: "linear-gradient(to right, black 0%, black 35%, transparent 100%)",
            maskImage: "linear-gradient(to right, black 0%, black 35%, transparent 100%)",
          }}
        />
        <div aria-hidden="true" className="absolute -left-40 top-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-[#202B61]/[0.06] blur-3xl" />

        {/* Consistent full-bleed gradient overlay (no oval shape) */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/10 to-white/40 pointer-events-none" />
      </div>

      {/* -- HERO CONTENT (PERFECTLY CENTERED, FITS EXACTLY IN 1 SCREEN) -- */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto text-center flex flex-col items-center justify-center">
        {/* Clean, Majestic Editorial Headline */}
        <h1 className="hero-h1 text-[#202B61] text-center max-w-4xl sm:max-w-5xl mx-auto">
          Let&apos;s Build Something<br />
          Exceptional Together
        </h1>

        {/* Balanced Descriptive Subtitle */}
        <p className="hero-sub font-medium text-[#202B61] leading-relaxed max-w-2xl sm:max-w-3xl text-center mx-auto mt-5 sm:mt-6">
          Have a product concept, an architectural challenge, or a business system to scale? Share your requirements with our engineering leadership in Dubai and India.
        </p>
      </div>

    </section>
  );
}
