"use client";

import React from "react";

export interface ClientLogosSectionProps {
  onOpenBooking?: () => void;
}

interface ClientLogo {
  id: string;
  src: string;
  alt: string;
  compact?: boolean;
  small?: boolean;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { id: "2", src: "/assets/clinet-logo/2.png", alt: "Arbitralis" },
  { id: "sillage", src: "/assets/clinet-logo/sillage.webp", alt: "Sillage d'Orient", compact: true },
  { id: "3", src: "/assets/clinet-logo/3.png", alt: "B&G Store" },
  { id: "elixir", src: "/assets/clinet-logo/elixir.png", alt: "Elixir Beauty", small: true },
  { id: "4", src: "/assets/clinet-logo/4.png", alt: "Decorpoint International" },
  { id: "zaria", src: "/assets/clinet-logo/zaria.png", alt: "Zaria Fine Fabrics", small: true },
  { id: "5", src: "/assets/clinet-logo/5.png", alt: "Dual Investments" },
  { id: "cbox", src: "/assets/clinet-logo/cbox.png", alt: "C-Box App", small: true },
  { id: "6", src: "/assets/clinet-logo/6.png", alt: "Cronite" },
  { id: "pipette", src: "/assets/clinet-logo/pipette.svg", alt: "Pipette Baby UAE", small: true },
  { id: "7", src: "/assets/clinet-logo/7.png", alt: "Emirates National Holdings" },
  { id: "ramon-bejar", src: "/assets/clinet-logo/ramon-bejar.png", alt: "Ramón Béjar", compact: true },
  { id: "8", src: "/assets/clinet-logo/8.png", alt: "MCH Global" },
  { id: "the-woods", src: "/assets/clinet-logo/the-woods.webp", alt: "The Woods Collection", compact: true },
  { id: "9", src: "/assets/clinet-logo/9.png", alt: "Filipino Institute" },
  { id: "artisto", src: "/assets/clinet-logo/artisto.png", alt: "Artisto Perfumes" },
  { id: "10", src: "/assets/clinet-logo/10.png", alt: "GDS Prestige" },
  { id: "extravaganza", src: "/assets/clinet-logo/extravaganza.svg", alt: "Extravaganza Beauté", compact: true },
  { id: "11", src: "/assets/clinet-logo/11.png", alt: "Ikon Petroleum" },
  { id: "pioneer-rm", src: "/assets/clinet-logo/pioneer-rm.png", alt: "Pioneer Ready Mix", compact: true },
  { id: "12", src: "/assets/clinet-logo/12.png", alt: "International Gemological Institute" },
  { id: "1", src: "/assets/clinet-logo/1.png", alt: "Al Ras" },
  { id: "13", src: "/assets/clinet-logo/13.png", alt: "Prime Logistics" },
  { id: "14", src: "/assets/clinet-logo/14.png", alt: "Alpha Horizon" },
  { id: "15", src: "/assets/clinet-logo/15.png", alt: "Apex Maritime" },
  { id: "1-1", src: "/assets/clinet-logo/1-1.png", alt: "Vertex Capital" },
  { id: "2-1", src: "/assets/clinet-logo/2-1.png", alt: "Zenith Global" },
  { id: "3-1", src: "/assets/clinet-logo/3-1.png", alt: "Sterling Crest" },
  { id: "4-1", src: "/assets/clinet-logo/4-1.png", alt: "Oasis Group" },
  { id: "5-1", src: "/assets/clinet-logo/5-1.png", alt: "Falcon Energy" },
  { id: "6-1", src: "/assets/clinet-logo/6-1.png", alt: "Regal Holdings" },
  { id: "7-1", src: "/assets/clinet-logo/7-1.png", alt: "Atlas Enterprise" },
];

export const ClientLogosSection: React.FC<ClientLogosSectionProps> = () => {
  // Duplicate array once for seamless -50% infinite trailing train loop
  const trailingLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="trusted-by"
      className="full-bleed relative w-full bg-white text-[#202B61] select-none py-7 sm:py-8 lg:py-9 overflow-hidden font-sans border-y border-slate-200/80"
    >
      <div className="w-full">
        {/* Subtle Section Label */}
        <div className="text-center mb-1.5 sm:mb-2">
          <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.28em] text-[#202B61] font-sans leading-none">
            Our Clients
          </p>
        </div>

        {/* Trailing Marquee Container with Soft Fade Edges (Continuous Train) */}
        <div className="relative w-full overflow-hidden flex items-center group">
          {/* Left Trailing Gradient Fade Mask */}
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 lg:w-60 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

          {/* Continuous Trailing Track (Train) */}
          <div
            className="flex shrink-0 items-center animate-marquee group-hover:[animation-play-state:paused]"
            style={{ animationDuration: "95s" }}
          >
            {trailingLogos.map((logo, idx) => (
              <div
                key={`${logo.id}-${idx}`}
                className="mx-3 sm:mx-4 lg:mx-5 shrink-0 flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105"
                title={logo.alt}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="eager"
                  className={`${
                    logo.small
                      ? "h-5 sm:h-6 lg:h-7 max-w-[105px] sm:max-w-[115px]"
                      : logo.compact
                        ? "h-6 sm:h-7 lg:h-8 max-w-[120px] sm:max-w-[135px]"
                        : "h-14 sm:h-16 lg:h-20 max-w-[200px]"
                  } w-auto object-contain opacity-95 hover:opacity-100 transition-opacity duration-300`}
                />
              </div>
            ))}
          </div>

          {/* Right Trailing Gradient Fade Mask */}
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 lg:w-60 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
