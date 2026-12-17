"use client";

import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WorkSection from "@/components/WorkSection";
import FooterSection from "@/components/FooterSection";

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
