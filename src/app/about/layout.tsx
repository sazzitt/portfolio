import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { AboutStructuredData } from "@/components/seo/StructuredData";

export const metadata: Metadata = buildPageMetadata({
  title: "About Sajit Thakur — CS Student & AI/ML Developer",
  description:
    "Learn about Sajit Thakur, a Computer Science Engineering Student and AI/ML and Software Development Enthusiast from India building LLM workflows, Python backends, and TypeScript/Next.js web applications.",
  path: "/about",
  image: "/images/about-1.jpg",
  keywords: ["Sajit Thakur Developer", "AI/ML Engineer", "Full-Stack Web Development"],
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AboutStructuredData />
      {children}
    </>
  );
}
