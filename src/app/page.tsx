"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-stone-800">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
      </main>
    </div>
  );
}
