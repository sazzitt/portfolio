import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { AboutStructuredData } from "@/components/seo/StructuredData";

export const metadata: Metadata = buildPageMetadata({
  title: "About Sajit Thakur — BE Computer Engineering (AI & ML) Student",
  description:
    "Learn about Sajit Thakur, a BE Computer Engineering (AI & ML) student at VIVA Institute of Technology, aspiring AI Engineer and Software Developer building LLM workflows, Python systems, and Next.js web applications.",
  path: "/about",
  image: "/images/about-1.jpg",
  keywords: ["Sajit Thakur Developer", "BE Computer Engineering AI ML", "Full-Stack Web Development"],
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
