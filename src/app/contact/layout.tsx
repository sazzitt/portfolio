import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Sajit Thakur",
  description:
    "Get in touch with Sajit Thakur for AI/ML engineering, software development, and full-stack Next.js web development projects or collaborations.",
  path: "/contact",
  keywords: ["Contact Sajit Thakur", "Hire AI/ML Developer", "Software Developer India"],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
