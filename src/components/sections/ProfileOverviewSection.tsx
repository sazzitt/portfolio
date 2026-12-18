"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const OVERVIEW_ROWS = [
  {
    index: "01",
    label: "Education & Focus",
    title: "BE Computer Engineering (AI & ML)",
    detail:
      "Pursuing Bachelor of Engineering in Computer Engineering with a specialization in Artificial Intelligence & Machine Learning at VIVA Institute of Technology. Focused on turning ML concepts and core computer science into practical, reliable software.",
  },
  {
    index: "02",
    label: "Core Technologies",
    title: "Python, TypeScript, Next.js & LLM Systems",
    detail:
      "Working across Python, TypeScript, React, Next.js (App Router), Tailwind CSS, GSAP, prompt-engineering pipelines, and Vercel deployment to ship end-to-end AI and full-stack web products.",
  },
  {
    index: "03",
    label: "Experience & Milestones",
    title: "Full-Stack Internship & Hackathons",
    detail:
      "Completed a 3-month Full Stack Web Development Internship at Internmo Pvt. Ltd. (Aug–Nov 2026), led Team Skill Forger's at VighnoSpark 2.0, built PaisaPlot in Prompt Run 2026 (94.45/100), and completed the VighnoLearn AI Software Development Bootcamp.",
    cta: { label: "View certificates", href: "/certificates", pageTitle: "Certificates" },
  },
  {
    index: "04",
    label: "Currently Exploring",
    title: "Applied AI Engineering & Software Craft",
    detail:
      "Deepening my knowledge in structured LLM workflows, intelligent backend systems, and responsive frontend engineering as an aspiring AI Engineer and Software Developer.",
  },
];

export default function ProfileOverviewSection() {
  const { navigateWithTransition } = usePageTransition();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-overview-row]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      ref={sectionRef}
      className="bg-white text-[#1C1D20] px-6 pb-24 md:px-24 md:pb-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2
            id="background-heading"
            className="text-[11px] uppercase tracking-[0.2em] text-[#1C1D20]/50 font-medium"
          >
            Background &amp; Stack
          </h2>
          <p className="text-sm text-[#1C1D20]/55">
            Sajit Thakur · Aspiring AI Engineer &amp; Software Developer
          </p>
        </div>

        <div className="divide-y divide-[#1C1D20]/15 border-y border-[#1C1D20]/15">
          {OVERVIEW_ROWS.map((row) => (
            <div
              key={row.index}
              data-overview-row
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-8 md:py-10 items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="text-xs text-[#1C1D20]/40 tabular-nums">
                  {row.index}
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-[#1C1D20]/55 font-medium">
                  {row.label}
                </span>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-xl md:text-2xl font-normal tracking-tight text-[#1C1D20] mb-2.5">
                  {row.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/70 max-w-2xl">
                  {row.detail}
                </p>

                {row.cta && (
                  <div className="mt-4">
                    <Magnetic strength={16} strengthText={8}>
                      <button
                        type="button"
                        onClick={() =>
                          navigateWithTransition(row.cta.href, row.cta.pageTitle)
                        }
                        className="nav-link-dot inline-flex items-center gap-1.5 text-sm text-[#1C1D20] hover:text-[#455CE9] transition-colors cursor-pointer"
                      >
                        <span>{row.cta.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </Magnetic>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
