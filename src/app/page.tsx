import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProfileOverviewSection from "@/components/sections/ProfileOverviewSection";
import WorkSection from "@/components/sections/WorkSection";
import FooterSection from "@/components/layout/FooterSection";
import { HomeStructuredData } from "@/components/seo/StructuredData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Sajit Thakur — Portfolio | AI/ML & Software Developer",
    description:
      "Official portfolio of Sajit Thakur (Thakur Sajit Sanjay) — BE Computer Engineering (AI & ML) student, aspiring AI Engineer and Software Developer showcasing AI/ML projects, web development, and software engineering.",
    path: "/",
    keywords: [
      "AI/ML Projects",
      "Software Development Projects",
      "Web Development",
      "BriefReady",
      "SkillMate",
      "PaisaPlot",
    ],
  }),
  title: {
    absolute: "Sajit Thakur — Portfolio | AI/ML & Software Developer",
  },
};

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <main className="min-h-screen w-full overflow-x-clip">
        <HeroSection />
        <AboutSection />
        <ProfileOverviewSection />
        <WorkSection />
        <FooterSection />
      </main>
    </>
  );
}
