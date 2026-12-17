"use client";

import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import WorkSection from "@/components/sections/WorkSection";
import FooterSection from "@/components/layout/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip">
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <FooterSection />
    </main>
  );
}
