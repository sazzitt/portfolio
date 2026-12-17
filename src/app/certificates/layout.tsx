import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Certificates & Hackathon Milestones",
  description:
    "Verified internships, hackathon participations, and AI software development certifications earned by Sajit Thakur, including Internmo Full Stack Internship, VighnoSpark 2.0, Prompt Run 2026, and VighnoLearn AI Bootcamp.",
  path: "/certificates",
  image: "/certificates/internmo-fullstack.png",
  keywords: ["Sajit Thakur Certificates", "Hackathons", "AI Bootcamp", "Full Stack Internship"],
});

export default function CertificatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
