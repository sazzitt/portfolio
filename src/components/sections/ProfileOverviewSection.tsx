"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Compass,
  Layers,
  Sparkles,
  Workflow,
} from "lucide-react";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import MagneticButton from "@/components/ui/MagneticButton";
import TechLogo, { type TechKey } from "@/components/ui/TechLogo";

gsap.registerPlugin(ScrollTrigger);

function MagneticPanelBox({
  onClick,
  children,
}: {
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const boxRef = useRef<HTMLButtonElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const fill = fillRef.current;
    if (!box || !fill) return;

    const onEnter = () => {
      gsap.killTweensOf(fill);
      gsap.fromTo(
        fill,
        { y: "80%" },
        { y: "0%", duration: 0.55, ease: "power2.inOut" }
      );
    };

    const onLeave = () => {
      gsap.killTweensOf(fill);
      gsap.to(fill, {
        y: "-80%",
        duration: 0.55,
        ease: "power2.inOut",
      });
    };

    box.addEventListener("mouseenter", onEnter);
    box.addEventListener("mouseleave", onLeave);
    return () => {
      box.removeEventListener("mouseenter", onEnter);
      box.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <Magnetic strength={18} strengthText={6} className="w-full">
      <button
        ref={boxRef}
        type="button"
        onClick={onClick}
        className="group/panel btn-magnetic w-full rounded-2xl border border-white/25 bg-[#141517]/30 backdrop-blur-md p-6 sm:p-7 text-left text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors duration-300 hover:border-[#455CE9] cursor-pointer"
      >
        <span
          ref={fillRef}
          className="btn-fill"
          style={{ backgroundColor: "#455CE9", transform: "translateY(80%)" }}
        />
        <span data-magnetic-text className="btn-text block w-full">
          {children}
        </span>
      </button>
    </Magnetic>
  );
}

function TrajectoryIcon({ kind }: { kind: "workflow" | "sparkles" | "layers" | "compass" }) {
  const cls = "h-4 w-4 text-[#455CE9] transition-colors duration-300 group-hover/panel:text-white";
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

          gsap.to(card, {
            scale: 0.96,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 82%",
              end: "top 26%",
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

        {/* Sticky Stacked Translucent Glass Cards */}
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
                className="group relative md:sticky origin-top rounded-3xl bg-[#1C1D20]/72 backdrop-blur-2xl backdrop-saturate-150 text-white border border-white/25 px-6 py-10 sm:px-10 sm:py-12 md:px-12 md:py-14 shadow-[0_24px_60px_-22px_rgba(20,21,23,0.42),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 hover:border-[#455CE9]/55 will-change-transform"
              >
                {/* Subtle Frosted Glass Specular Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.12] via-white/[0.02] to-transparent" />
                </div>

                <div
                  ref={(el) => {
                    innerRefs.current[idx] = el;
                  }}
                  className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
                >
                    {/* Left Column: Index, Title with Magnetic Hover Blue, Detail, Tags, Liquid MagneticButton */}
                    <div className="lg:col-span-6 flex flex-col justify-between gap-7">
                      <div>
                        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-white/75 font-medium mb-5">
                          <span className="text-white font-medium tabular-nums transition-colors duration-300 group-hover:text-[#455CE9]">
                            {card.index}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-white/50" />
                          <span>{card.year}</span>
                          <span className="hidden sm:inline text-white/50">/</span>
                          <span className="hidden sm:inline">{card.label}</span>
                        </div>

                        <h3 className="text-3xl sm:text-4xl md:text-[2.75rem] font-normal tracking-tight leading-[1.1] text-white mb-5">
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

                        <p className="text-sm md:text-base leading-relaxed text-white/85 max-w-xl mb-6">
                          {card.detail}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {card.tags.map((tag) => (
                            <span
                              key={tag.label}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.1] backdrop-blur-sm px-3.5 py-1 text-xs font-normal text-white"
                            >
                              {tag.tech ? (
                                <TechLogo name={tag.tech} size={13} theme="dark" />
                              ) : (
                                <span className="h-1 w-1 rounded-full bg-white/60" />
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
                          className="rounded-full border border-white/30 bg-white/[0.1] backdrop-blur-sm px-7 py-3.5 text-sm font-normal text-white transition-colors duration-300 hover:border-transparent hover:text-white"
                        >
                          <span>{cta.label}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </MagneticButton>
                      </div>
                    </div>

                    {/* Right Column: Whole Panel as Translucent Glass Magnetic Blue Box */}
                    <div className="lg:col-span-6">
                      <MagneticPanelBox
                        onClick={() => navigateWithTransition(cta.href, cta.pageTitle)}
                      >
                        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/20 transition-colors duration-300 group-hover/panel:border-white/30">
                          <div className="flex items-center gap-3.5 min-w-0">
                            {card.panelLogo ? (
                              <div className="h-11 w-11 shrink-0 rounded-md bg-white/95 p-1 flex items-center justify-center">
                                <img
                                  src={card.panelLogo}
                                  alt={card.panelLogoAlt || card.panelTitle}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            ) : card.index === "04" ? (
                              <div className="h-9 w-9 shrink-0 flex items-center justify-center text-[#455CE9] transition-colors duration-300 group-hover/panel:text-white">
                                <Compass className="h-5 w-5" />
                              </div>
                            ) : null}

                            <div className="min-w-0">
                              <p className="text-[11px] uppercase tracking-[0.18em] text-white/75 font-medium transition-colors duration-300 group-hover/panel:text-white/90">
                                {card.panelEyebrow}
                              </p>
                              <p className="text-lg font-normal tracking-tight text-white mt-0.5 truncate">
                                {card.panelTitle}
                              </p>
                            </div>
                          </div>

                          <span className="text-xs text-white/70 tabular-nums shrink-0 transition-colors duration-300 group-hover/panel:text-white/95">
                            {card.index}
                          </span>
                        </div>

                        <div className="divide-y divide-white/15 transition-colors duration-300 group-hover/panel:divide-white/25">
                          {card.panelItems.map((item) => (
                            <div
                              key={item.name}
                              className="flex items-center justify-between gap-4 py-4 last:pb-0"
                            >
                              <div className="flex items-center gap-3.5 min-w-0">
                                {item.companyLogo ? (
                                  <div
                                    className={`h-7 w-14 shrink-0 px-1.5 py-1 rounded-sm flex items-center justify-center ${
                                      item.companyLogo.darkBg
                                        ? "bg-[#141517]"
                                        : "bg-white/95"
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
                                  <div className="flex items-center gap-1.5 shrink-0 [&_svg.lucide]:transition-colors [&_svg.lucide]:duration-300 group-hover/panel:[&_svg.lucide]:text-white">
                                    {item.techLogos.map((tk) => (
                                      <TechLogo key={tk} name={tk} size={14} theme="dark" />
                                    ))}
                                  </div>
                                ) : item.icon ? (
                                  <div className="h-6 w-6 shrink-0 flex items-center justify-center">
                                    <TrajectoryIcon kind={item.icon} />
                                  </div>
                                ) : (
                                  <span className="text-xs text-white/60 tabular-nums w-6 shrink-0 transition-colors duration-300 group-hover/panel:text-white/90">
                                    {item.code}
                                  </span>
                                )}

                                <span className="text-sm sm:text-base font-normal text-white truncate">
                                  {item.name}
                                </span>
                              </div>
                              <span className="text-xs sm:text-sm text-white/75 text-right shrink-0 transition-colors duration-300 group-hover/panel:text-white/95">
                                {item.meta}
                              </span>
                            </div>
                          ))}
                        </div>
                      </MagneticPanelBox>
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
