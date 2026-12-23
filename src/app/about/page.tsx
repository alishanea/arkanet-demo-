"use client";

import { useState } from "react";

import { Footer } from "@/components/layout/Footer";
import { ContactFormModal } from "@/components/modals/ContactFormModal";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutWhoWeAre } from "@/components/about/AboutWhoWeAre";
import { AboutPrinciples } from "@/components/about/AboutPrinciples";
import { AboutClients } from "@/components/about/AboutClients";
import { AboutTestimonials } from "@/components/about/AboutTestimonials";
import { AboutCTA } from "@/components/about/AboutCTA";

export default function AboutPage() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  return (
    <main className="min-h-screen bg-white text-[#202B61] selection:bg-[#202B61] selection:text-white overflow-x-hidden font-sans pt-20 sm:pt-24 lg:pt-28">

      <ContactFormModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />

      <AboutHero />
      <AboutWhoWeAre />
      <AboutPrinciples />
      <AboutClients />
      <AboutTestimonials />
      <AboutCTA onOpenBooking={openContact} />

      <Footer onOpenBooking={openContact}  />
    </main>
  );
}
