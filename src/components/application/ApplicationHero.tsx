import React from "react";

const APPLICATION_HIGHLIGHTS = [
  {
    label: "Delivery",
    title: "From idea to launch",
    description: "Research, planning, design, and engineering connect a clear business need to a usable application.",
  },
  {
    label: "Customer experience",
    title: "Connected digital journeys",
    description: "Web, mobile, commerce, and service features work together around how customers browse and buy.",
  },
  {
    label: "Ongoing support",
    title: "Improved after launch",
    description: "Maintenance and new features help each application keep pace as customer needs and priorities change.",
  },
];

export const ApplicationHero: React.FC = () => {
  return (
    <section className="relative w-full sm:min-h-screen sm:min-h-[100dvh] pt-24 sm:pt-32 lg:pt-36 pb-8 sm:pb-16 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-200/90 text-left flex flex-col justify-center">
      <div className="max-w-[1400px] w-full mx-auto space-y-8 sm:space-y-10 sm:my-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-2 text-left">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#202B61]/75 font-sans mb-3">
              Applications &amp; storefronts
            </p>
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#202B61] tracking-tight leading-[1.05] text-balance">
              Digital products built around business needs
            </h1>
          </div>

          <p className="max-w-md lg:max-w-lg lg:pb-1 font-sans text-sm sm:text-[15px] text-[#202B61]/80 leading-relaxed font-normal text-pretty">
            Explore Arkanet software, mobile apps, and digital storefronts designed for customers and the teams who serve them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 pt-2 items-stretch">
          {APPLICATION_HIGHLIGHTS.map((item) => (
            <article
              key={item.label}
              className="rounded-lg bg-white border border-slate-200/90 p-6 sm:p-7 flex flex-col min-h-[220px]"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#202B61]/65">
                {item.label}
              </p>
              <div className="mt-auto pt-8 space-y-2">
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#202B61] tracking-tight">
                  {item.title}
                </h2>
                <p className="font-sans text-sm text-[#202B61]/75 leading-relaxed text-pretty">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
