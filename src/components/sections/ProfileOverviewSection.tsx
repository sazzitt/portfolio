"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Compass,
  Layers,
  Mail,
  Sparkles,
  Workflow,
} from "lucide-react";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

type TechKey =
  | "Python"
  | "LLM"
  | "TypeScript"
  | "Next.js"
  | "React"
  | "Tailwind"
  | "GSAP"
  | "Vercel"
  | "GitHub"
  | "EmailJS";

function TechLogo({ name, size = 14 }: { name: TechKey; size?: number }) {
  switch (name) {
    case "Python":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9v2h4.2v.6H6.1S3 6.2 3 10.6c0 4.4 2.7 4.2 2.7 4.2h1.6v-2s-.1-2.7 2.6-2.7h4.4s2.5 0 2.5-2.4V4.5S17.2 2 11.9 2zm-2 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.1-1.9 4.1-1.9v-2h-4.2v-.6h5.9s3.1.3 3.1-4.1c0-4.4-2.7-4.2-2.7-4.2h-1.6v2s.1 2.7-2.6 2.7H9.7s-2.5 0-2.5 2.4v3.2S6.8 22 12.1 22zm2-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            fill="#FFF"
            d="M11.6 11.2H9.2v7.2H7.4v-7.2H5V9.6h6.6v1.6zm7.3 4.8c0 1.6-1.2 2.6-3.2 2.6-1.2 0-2.4-.4-3.1-1v-1.8c.8.7 1.9 1.2 2.9 1.2.9 0 1.5-.3 1.5-1 0-.6-.5-.9-1.7-1.4-1.5-.6-2.5-1.3-2.5-2.7 0-1.5 1.2-2.5 3-2.5 1.1 0 2 .3 2.7.7l-.6 1.5c-.6-.4-1.4-.6-2.1-.6-.8 0-1.3.3-1.3.9 0 .6.4.9 1.6 1.3 1.6.7 2.8 1.3 2.8 2.8z"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1C1D20" />
          <path
            fill="#FFF"
            d="M8.5 7.5h1.4v9H8.5zm6.5 0h1.4v5.7l-1.4-1.8zm-5.6 0 7.7 9.9-1.2.9-7.9-10.1z"
          />
        </svg>
      );
    case "React":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#087EA4" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#087EA4"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#087EA4"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "Tailwind":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.16 9.48 12 7 12z"
          />
        </svg>
      );
    case "GSAP":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0AE448" />
          <path
            fill="#0E100F"
            d="M15.8 11.2h-4v1.7h2.2c-.3 1.2-1.2 1.9-2.4 1.9-1.6 0-2.7-1.2-2.7-2.8s1.1-2.8 2.7-2.8c.9 0 1.7.4 2.2 1.1l1.4-1.1C14.3 8 13 7.3 11.5 7.3 8.9 7.3 7 9.3 7 12s1.9 4.7 4.5 4.7c2.7 0 4.4-1.8 4.4-4.7 0-.3 0-.5-.1-.8z"
          />
        </svg>
      );
    case "Vercel":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#1C1D20" d="M12 4 21 20H3z" />
        </svg>
      );
    case "GitHub":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#1C1D20"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );
    case "LLM":
      return <Sparkles style={{ width: size, height: size }} className="text-[#455CE9]" />;
    case "EmailJS":
      return <Mail style={{ width: size, height: size }} className="text-[#455CE9]" />;
  }
}

function TrajectoryIcon({ kind }: { kind: "workflow" | "sparkles" | "layers" | "compass" }) {
  const cls = "h-4 w-4 text-[#455CE9]";
  switch (kind) {
    case "workflow":
      return <Workflow className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "compass":
      return <Compass className={cls} />;
  }
}

interface PanelItem {
  code?: string;
  techLogos?: TechKey[];
  companyLogo?: { src: string; alt: string; darkBg?: boolean };
  icon?: "workflow" | "sparkles" | "layers" | "compass";
  name: string;
  meta: string;
}

interface StackCardData {
  index: string;
  year: string;
  label: string;
  titlePlain: string;
  titleAccent: string;
  detail: string;
  tags: { label: string; tech?: TechKey }[];
  surfaceBg: string;
  cta: { label: string; href: string; pageTitle: string };
  panelEyebrow: string;
  panelTitle: string;
  panelSubtitle?: string;
  panelLogo?: string;
  panelLogoAlt?: string;
  panelItems: PanelItem[];
}

const STACK_CARDS: StackCardData[] = [
  {
    index: "01",
    year: "EDUCATION",
    label: "BE Computer Engineering",
    titlePlain: "AI & ",
    titleAccent: "Machine Learning",
    detail:
      "Pursuing Bachelor of Engineering in Computer Engineering with a specialization in Artificial Intelligence & Machine Learning at VIVA Institute of Technology—building strong foundations in algorithms, ML concepts, and practical software.",
    tags: [
      { label: "BE Computer Engineering" },
      { label: "AI & ML" },
      { label: "Algorithms" },
      { label: "VIVA Institute of Technology" },
    ],
    surfaceBg: "#F7F8FA",
    cta: { label: "About my journey", href: "/about", pageTitle: "About" },
    panelEyebrow: "Academic Foundation",
    panelTitle: "VIVA Institute of Technology",
    panelSubtitle: "Vishnu Waman Thakur Charitable Trust",
    panelLogo: "/images/viva-logo.png",
    panelLogoAlt: "VIVA Institute of Technology crest logo",
    panelItems: [
      { code: "01", name: "Core Computer Engineering", meta: "DSA, Systems & Architecture" },
      { code: "02", name: "AI & Machine Learning Track", meta: "Models, Data & Reasoning" },
      { code: "03", name: "Applied LLM Engineering", meta: "Structured Prompt Pipelines" },
      { code: "04", name: "Full-Stack Product Craft", meta: "Concept to Deployment" },
    ],
  },
  {
    index: "02",
    year: "TECH STACK",
    label: "Core Technologies",
    titlePlain: "Python, Next.js & ",
    titleAccent: "LLM Systems",
    detail:
      "Working across Python backends, TypeScript, React, Next.js App Router, Tailwind CSS, GSAP motion, and LLM prompt pipelines to build fast, structured products deployed on Vercel.",
    tags: [
      { label: "Python", tech: "Python" },
      { label: "TypeScript", tech: "TypeScript" },
      { label: "Next.js", tech: "Next.js" },
      { label: "React", tech: "React" },
      { label: "Tailwind CSS", tech: "Tailwind" },
      { label: "GSAP", tech: "GSAP" },
      { label: "Vercel", tech: "Vercel" },
    ],
    surfaceBg: "#F2F4F9",
    cta: { label: "Explore projects", href: "/work", pageTitle: "Work" },
    panelEyebrow: "Engineering Toolkit",
    panelTitle: "End-to-End Architecture",
    panelSubtitle: "Production-Ready AI & Web Stack",
    panelItems: [
      {
        techLogos: ["Python", "LLM"],
        name: "Python · LLM Pipelines · Requirement AI",
        meta: "Intelligent Systems",
      },
      {
        techLogos: ["TypeScript", "Next.js", "React", "Tailwind"],
        name: "TypeScript · Next.js · React · Tailwind",
        meta: "Frontend Craft",
      },
      {
        techLogos: ["GSAP"],
        name: "GSAP · ScrollTrigger · Lenis",
        meta: "Editorial Motion",
      },
      {
        techLogos: ["Vercel", "GitHub", "EmailJS"],
        name: "Vercel · GitHub · EmailJS",
        meta: "Production Delivery",
      },
    ],
  },
  {
    index: "03",
    year: "2026",
    label: "Experience & Milestones",
    titlePlain: "Internship & ",
    titleAccent: "Hackathons",
    detail:
      "Completed a 3-month Full Stack Web Development Internship at Internmo Pvt. Ltd. (Aug–Nov 2026), led Team Skill Forger's at VighnoSpark 2.0, built PaisaPlot in Prompt Run 2026 (94.45/100), and completed the VighnoLearn AI Bootcamp.",
    tags: [
      { label: "Internmo Pvt. Ltd." },
      { label: "VighnoSpark 2.0" },
      { label: "Prompt Run 2026" },
      { label: "VighnoLearn" },
    ],
    surfaceBg: "#F6F5F1",
    cta: { label: "View certificates", href: "/certificates", pageTitle: "Certificates" },
    panelEyebrow: "Verified Credentials",
    panelTitle: "Industry & Hackathon Record",
    panelSubtitle: "Internships, Competitions & Bootcamps",
    panelItems: [
      {
        companyLogo: { src: "/images/logos/internmo.png", alt: "Internmo logo" },
        name: "Full Stack Web Dev Intern · Internmo Pvt. Ltd.",
        meta: "Aug – Nov 2026",
      },
      {
        companyLogo: {
          src: "/images/logos/vighnotech.png",
          alt: "VighnoTech logo",
          darkBg: true,
        },
        name: "VighnoSpark 2.0 · Team Skill Forger's Leader",
        meta: "Built SkillMate",
      },
      {
        companyLogo: { src: "/images/logos/unstop.png", alt: "Unstop logo" },
        name: "Prompt Run 2026 · Frontend Arena (Unstop)",
        meta: "Built PaisaPlot",
      },
      {
        companyLogo: { src: "/images/logos/vighnolearn.png", alt: "VighnoLearn logo" },
        name: "9-Days AI Software Development Bootcamp",
        meta: "VighnoLearn · Sep 2026",
      },
    ],
  },
  {
    index: "04",
    year: "DIRECTION",
    label: "Currently Exploring",
    titlePlain: "Applied AI & ",
    titleAccent: "Software Craft",
    detail:
      "Deepening my knowledge in applied machine learning, reliable LLM workflows, scalable backend engineering, and refined interactive interfaces as an aspiring AI Engineer and Software Developer.",
    tags: [
      { label: "Applied ML" },
      { label: "LLM Workflows" },
      { label: "Backend Logic" },
      { label: "Interactive Web" },
    ],
    surfaceBg: "#EEF2FA",
    cta: { label: "Get in touch", href: "/contact", pageTitle: "Contact" },
    panelEyebrow: "2026 Trajectory",
    panelTitle: "Aspiring AI Engineer & Builder",
    panelSubtitle: "Learning & Engineering Focus",
    panelItems: [
      {
        icon: "workflow",
        name: "Structured LLM Pipelines",
        meta: "Reliable classification & extraction",
      },
      {
        icon: "sparkles",
        name: "Practical AI Products",
        meta: "Solving real user bottlenecks",
      },
      {
        icon: "layers",
        name: "Scalable TypeScript Systems",
        meta: "Clean architecture & speed",
      },
      {
        icon: "compass",
        name: "Open to Collaborations",
        meta: "Internships & AI product builds",
      },
    ],
  },
];

export default function ProfileOverviewSection({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const { navigateWithTransition } = usePageTransition();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        cardRefs.current.forEach((card, idx) => {
          const nextCard = cardRefs.current[idx + 1];
          const inner = innerRefs.current[idx];
          if (!card || !nextCard || !inner) return;

          gsap.to(inner, {
            scale: 0.97,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 75%",
              end: "top 22%",
              scrub: true,
            },
          });
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id={variant === "about" ? "about-background" : "background"}
      aria-labelledby={
        variant === "about" ? "about-background-heading" : "background-heading"
      }
      ref={sectionRef}
      className={`bg-white text-[#1C1D20] pb-24 md:pb-36 ${
        variant === "about" ? "px-6 md:px-14" : "px-6 md:px-24"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Eyebrow & Heading */}
        <div className="mb-12 md:mb-16">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#1C1D20]/45 font-medium mb-3">
            {variant === "about"
              ? "Education, Experience & Skills"
              : "01 · Profile & Capabilities"}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              id={
                variant === "about"
                  ? "about-background-heading"
                  : "background-heading"
              }
              className="text-4xl sm:text-5xl md:text-[3.75rem] font-normal tracking-tight leading-[1.06] text-[#1C1D20]"
            >
              Background{" "}
              <Magnetic strength={20} strengthText={10}>
                <span
                  data-magnetic-text
                  className="relative inline-block cursor-default transition-colors duration-300 hover:text-[#455CE9] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#455CE9] after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.7,0,0.3,1)] hover:after:scale-x-100"
                >
                  &amp; Stack
                </span>
              </Magnetic>
            </h2>
            <p className="text-sm text-[#1C1D20]/55">
              Sajit Thakur · Aspiring AI Engineer &amp; Software Developer
            </p>
          </div>
        </div>

        {/* Sticky Stacked Cards Deck (Flat Hairline Swiss-Editorial Style) */}
        <div className="space-y-6 md:space-y-10">
          {STACK_CARDS.map((card, idx) => {
            const cta =
              variant === "about" && idx === 0
                ? { label: "Back to Home", href: "/", pageTitle: "Home" }
                : card.cta;

            return (
              <div
                key={card.index}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  top: "4.5rem",
                  zIndex: idx + 1,
                }}
                className="group relative md:sticky bg-white border-t border-b border-[#1C1D20]/18 py-10 sm:py-12 md:py-14 transition-colors duration-300 hover:border-t-[#455CE9]"
              >
                <div
                  ref={(el) => {
                    innerRefs.current[idx] = el;
                  }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start origin-top will-change-transform"
                >
                  {/* Left Column: Index, Title with Magnetic Hover Blue, Detail, Tags, Liquid MagneticButton */}
                  <div className="lg:col-span-6 flex flex-col justify-between gap-7">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 font-medium mb-5">
                        <span className="text-[#1C1D20] font-medium tabular-nums transition-colors duration-300 group-hover:text-[#455CE9]">
                          {card.index}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[#1C1D20]/25" />
                        <span>{card.year}</span>
                        <span className="hidden sm:inline text-[#1C1D20]/25">/</span>
                        <span className="hidden sm:inline">{card.label}</span>
                      </div>

                      <h3 className="text-3xl sm:text-4xl md:text-[2.75rem] font-normal tracking-tight leading-[1.1] text-[#1C1D20] mb-5">
                        {card.titlePlain}
                        <Magnetic strength={22} strengthText={12}>
                          <span
                            data-magnetic-text
                            className="relative inline-block cursor-default transition-colors duration-300 hover:text-[#455CE9] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#455CE9] after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.7,0,0.3,1)] hover:after:scale-x-100"
                          >
                            {card.titleAccent}
                          </span>
                        </Magnetic>
                      </h3>

                      <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/70 max-w-xl mb-6">
                        {card.detail}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {card.tags.map((tag) => (
                          <span
                            key={tag.label}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1D20]/15 bg-white px-3.5 py-1 text-xs font-normal text-[#1C1D20]/80"
                          >
                            {tag.tech ? (
                              <TechLogo name={tag.tech} size={13} />
                            ) : (
                              <span className="h-1 w-1 rounded-full bg-[#1C1D20]/40" />
                            )}
                            <span>{tag.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <MagneticButton
                        onClick={() => navigateWithTransition(cta.href, cta.pageTitle)}
                        strength={22}
                        strengthText={10}
                        fillColor="#455CE9"
                        className="rounded-full border border-[#1C1D20]/20 bg-white px-7 py-3.5 text-sm font-normal text-[#1C1D20] transition-colors duration-300 hover:border-transparent hover:text-white"
                      >
                        <span>{cta.label}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </div>

                  {/* Right Column: Flat Swiss-Editorial Hairline Table (Matches /work List Design) */}
                  <div className="lg:col-span-6">
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#1C1D20]/15">
                      <div className="flex items-center gap-3.5 min-w-0">
                        {card.panelLogo ? (
                          <div className="h-11 w-11 shrink-0 p-0.5 flex items-center justify-center">
                            <img
                              src={card.panelLogo}
                              alt={card.panelLogoAlt || card.panelTitle}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-contain"
                            />
                          </div>
                        ) : card.index === "04" ? (
                          <div className="h-9 w-9 shrink-0 flex items-center justify-center text-[#455CE9]">
                            <Compass className="h-5 w-5" />
                          </div>
                        ) : null}

                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 font-medium">
                            {card.panelEyebrow}
                          </p>
                          <p className="text-lg font-normal tracking-tight text-[#1C1D20] mt-0.5 truncate">
                            {card.panelTitle}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs text-[#1C1D20]/40 tabular-nums shrink-0">
                        {card.index}
                      </span>
                    </div>

                    <div className="divide-y divide-[#1C1D20]/12 border-b border-[#1C1D20]/12">
                      {card.panelItems.map((item) => (
                        <div
                          key={item.name}
                          className="group/row flex items-center justify-between gap-4 py-4 transition-opacity duration-300 hover:opacity-55"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            {item.companyLogo ? (
                              <div
                                className={`h-7 w-14 shrink-0 px-1.5 py-1 flex items-center justify-center ${
                                  item.companyLogo.darkBg
                                    ? "bg-[#141517] rounded-sm"
                                    : "bg-transparent"
                                }`}
                              >
                                <img
                                  src={item.companyLogo.src}
                                  alt={item.companyLogo.alt}
                                  loading="lazy"
                                  decoding="async"
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                            ) : item.techLogos ? (
                              <div className="flex items-center gap-1.5 shrink-0">
                                {item.techLogos.map((tk) => (
                                  <TechLogo key={tk} name={tk} size={14} />
                                ))}
                              </div>
                            ) : item.icon ? (
                              <div className="h-6 w-6 shrink-0 flex items-center justify-center">
                                <TrajectoryIcon kind={item.icon} />
                              </div>
                            ) : (
                              <span className="text-xs text-[#1C1D20]/40 tabular-nums w-6 shrink-0">
                                {item.code}
                              </span>
                            )}

                            <span className="text-sm sm:text-base font-normal text-[#1C1D20] truncate transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover/row:translate-x-1">
                              {item.name}
                            </span>
                          </div>
                          <span className="text-xs sm:text-sm text-[#1C1D20]/55 text-right shrink-0">
                            {item.meta}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
