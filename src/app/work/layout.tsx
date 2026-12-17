import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { WorkCollectionStructuredData } from "@/components/seo/StructuredData";
import { DEPLOYED_PROJECTS } from "@/data/projects";

export const metadata: Metadata = buildPageMetadata({
  title: "Work & AI/ML Software Projects",
  description:
    "Explore AI/ML and software development projects by Sajit Thakur, including BriefReady (LLM requirement pipeline), SkillMate (Next.js student platform), and PaisaPlot (interactive FinTech simulator).",
  path: "/work",
  image: "/projects/briefready.png",
  keywords: ["AI/ML Projects", "Software Development Projects", "Web Development Portfolio"],
});

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <WorkCollectionStructuredData projects={DEPLOYED_PROJECTS} />
      {children}
    </>
  );
}
