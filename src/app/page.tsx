"use client";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { CatsSection } from "@/components/CatsSection";
import { DonationsSection } from "@/components/DonationsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedCat, setSelectedCat] = useState("");
  const [prefilledContact, setPrefilledContact] = useState<{
    subject: string;
    message: string;
  } | null>(null);

  return (
    <div className="min-h-screen bg-white text-stone-800">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <CatsSection
          onSelectCat={(catName) => {
            setPrefilledContact(null);
            setSelectedCat(catName);
          }}
        />
        <DonationsSection
          onSelectDonation={(subject, message) => {
            setSelectedCat("");
            setPrefilledContact({ subject, message });
          }}
        />
        <ContactSection
          selectedCat={selectedCat}
          prefilledContact={prefilledContact}
        />
      </main>
      <Footer />
    </div>
  );
}
