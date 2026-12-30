export type CertificateCategory = "internship" | "hackathon" | "bootcamp";

export interface Certificate {
  id: string;
  title: string;
  shortTitle: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  categoryLabel: string;
  credentialId?: string;
  verifyUrl?: string;
  description: string;
  image: string;
  bgTint: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    id: "codeastra-india-2026",
    title: "CodeAstra India 2026 — National Finalist",
    shortTitle: "CodeAstra India 2026",
    issuer: "WeCode Coders · Inkloom",
    date: "Dec 2026",
    category: "hackathon",
    categoryLabel: "Hackathon",
    credentialId: "CAS-ZC2ZCZ",
    verifyUrl: "https://wecodecoders.in/verify/CAS-ZC2ZCZ",
    description:
      "Recognised as a National Finalist at CodeAstra India 2026 (3–14 December 2026), organised by WeCode Coders with title sponsor Inkloom. Led Team AURØNIX as Team Leader to achieve 43rd Rank among the Top 50 ranks, selected from 1,231 total teams.",
    image: "/certificates/codeastra-india-2026.png",
    bgTint: "#ECE8DF",
  },
  {
    id: "internmo-fullstack",
    title: "Full Stack Web Development Internship",
    shortTitle: "Full Stack Internship",
    issuer: "Internmo Pvt. Ltd.",
    date: "Nov 2026",
    category: "internship",
    categoryLabel: "Internship",
    credentialId: "Inter0590",
    description:
      "Successfully completed a 3-month internship in Full Stack Web Development at Internmo Pvt. Ltd. (August 2026 – November 2026). Worked on real-time industry projects under mentorship, mastering core frameworks and software development workflows.",
    image: "/certificates/internmo-fullstack.png",
    bgTint: "#E7E4DD",
  },
  {
    id: "vighnospark-hackathon",
    title: "VighnoSpark 2.0 Hackathon",
    shortTitle: "VighnoSpark 2.0",
    issuer: "VighnoTech",
    date: "2026",
    category: "hackathon",
    categoryLabel: "Hackathon",
    description:
      "Participated in VighnoSpark 2.0 Hackathon as the Team Leader of Team Skill Forger's. Led the team and built SkillMate, a student-focused platform designed to connect students through skill sharing and campus-based services.",
    image: "/certificates/vighnospark-hackathon.png",
    bgTint: "#DDE1E7",
  },
  {
    id: "prompt-run-hackathon",
    title: "Prompt Run 2026 Hackathon",
    shortTitle: "Prompt Run 2026",
    issuer: "Frontend Arena · Unstop",
    date: "2026",
    category: "hackathon",
    categoryLabel: "Hackathon",
    description:
      "Participated in Prompt Run 2026 organized by Frontend Arena via Unstop, representing VIVA Institute of Technology. Developed PaisaPilot (PaisaPlot), a Gen-Z focused expense-tracking web application, achieving 94.45/100.",
    image: "/certificates/prompt-run-hackathon.png",
    bgTint: "#E2E6EC",
  },
  {
    id: "vighnolearn-ai-bootcamp",
    title: "9-Days AI Software Development Bootcamp",
    shortTitle: "AI Development Bootcamp",
    issuer: "VighnoLearn",
    date: "Sep 2026",
    category: "bootcamp",
    categoryLabel: "Bootcamp",
    description:
      "Successfully completed the 9-Days AI Software Development Bootcamp conducted by VighnoLearn on September 14, 2026, gaining hands-on exposure to AI-driven software engineering and modern development practices.",
    image: "/certificates/vighnolearn-ai-bootcamp.png",
    bgTint: "#E5E2DC",
  },
];
