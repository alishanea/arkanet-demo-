"use client";

import React from "react";

export function AboutHero() {
  return (
    <section className="relative w-full h-[100vh] h-[100dvh] flex flex-col justify-center items-center bg-white text-[#202B61] select-none py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 border-b border-slate-200/80 overflow-hidden font-sans">
      
      {/* Soft aurora background: drifting brand-colour light on white */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#fbfcfe]">
        <div className="about-aurora absolute -top-[25%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-[#202B61]/[0.10] blur-[120px]" />
        <div className="about-aurora-slow absolute -bottom-[30%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-[#5b6fd6]/[0.10] blur-[120px]" />
        <div className="about-aurora absolute top-[15%] left-[30%] w-[30vw] h-[30vw] rounded-full bg-[#D72229]/[0.05] blur-[110px]" />

        {/* Large, faint Arkanet mark blended into the light */}
        <img
          src="/assets/images/arkanet-mark.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-y-0 right-[2vw] h-full w-[92vw] object-contain object-right opacity-[0.09] sm:w-[72vw] lg:w-auto lg:max-w-[70vw]"
        />

        {/* Left: dotted map linking Dubai and Kerala */}
        <img
          src="/assets/images/bg/about-map-dubai-kerala.svg"
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute left-[1vw] top-1/2 -translate-y-1/2 w-[22vw] max-w-[420px]"
        />

        {/* very faint fine grid, fading out at the edges */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(32,43,97,0.10) 1px, transparent 1.2px)",
            backgroundSize: "32px 32px",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />

        <style>{`
          @keyframes aboutDrift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-3%,4%) scale(1.06); } }
          .about-aurora { animation: aboutDrift 18s ease-in-out infinite; }
          .about-aurora-slow { animation: aboutDrift 26s ease-in-out infinite reverse; }
          @media (prefers-reduced-motion: reduce) { .about-aurora, .about-aurora-slow { animation: none; } }
        `}</style>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto text-center flex flex-col items-center justify-center">
        <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6">
          <h1 className="hero-h1 text-[#202B61] text-center">
            Architects of Modern<br />
            Digital Infrastructure
          </h1>

          <p className="hero-sub font-medium text-[#202B61] leading-[1.65] max-w-2xl sm:max-w-3xl text-center mx-auto text-pretty">
            With 15+ years of technology and enterprise engineering experience, Arkanet Technologies blends AI, Blockchain, IoT, AR/VR, and cloud infrastructure to architect next-generation digital platforms for enterprises and ambitious brands worldwide.
          </p>
        </div>
      </div>

    </section>
  );
}
