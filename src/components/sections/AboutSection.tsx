"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePageTransition } from "@/components/layout/TransitionContext";
import MagneticButton from "@/components/ui/MagneticButton";
import TechLogo, { type TechKey } from "@/components/ui/TechLogo";

gsap.registerPlugin(ScrollTrigger);

interface IntroToken {
  text: string;
  emphasis?: "name" | "serif-accent";
}

const INTRO_TOKENS: IntroToken[] = [
  { text: "Hi," },
  { text: "I'm" },
  { text: "Sajit", emphasis: "name" },
  { text: "Thakur", emphasis: "name" },
  { text: "—" },
  { text: "building" },
  { text: "practical" },
  { text: "AI", emphasis: "serif-accent" },
  { text: "products", emphasis: "serif-accent" },
  { text: "and" },
  { text: "modern", emphasis: "serif-accent" },
  { text: "web", emphasis: "serif-accent" },
  { text: "software", emphasis: "serif-accent" },
  { text: "from" },
  { text: "India." },
];

const VERIFIED_STACK: { label: string; tech: TechKey }[] = [
  { label: "Python", tech: "Python" },
  { label: "TypeScript", tech: "TypeScript" },
  { label: "Next.js", tech: "Next.js" },
  { label: "React", tech: "React" },
  { label: "Tailwind CSS", tech: "Tailwind" },
  { label: "LLM Pipelines", tech: "LLM" },
  { label: "GSAP", tech: "GSAP" },
  { label: "Vercel", tech: "Vercel" },
];

export default function AboutSection() {
  const { navigateWithTransition } = usePageTransition();
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (wordsRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wordsRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.fromTo(
          wordsRef.current.querySelectorAll(".span-line-inner"),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.018,
            ease: "power3.out",
          }
        );

        const serifInners = wordsRef.current.querySelectorAll(".serif-word-highlight");
        if (serifInners.length) {
          // 1. Hand-drawn editorial ink underline sweeps cleanly across wrapped lines
          tl.fromTo(
            serifInners,
            { backgroundSize: "0% 1.5px" },
            {
              backgroundSize: "100% 1.5px",
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.45"
          );

          // 2. Subtle ambient color breathe & micro-lift between #455CE9 and #334BD3
          gsap.to(serifInners, {
            color: "#334BD3",
            y: -1.5,
            duration: 2.2,
            stagger: { each: 0.16, yoyo: true, repeat: -1 },
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 0.9,
          });
        }
      }

      if (paraRef.current) {
        gsap.fromTo(
          paraRef.current,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: {
              trigger: paraRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (stackRef.current) {
        gsap.fromTo(
          stackRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stackRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (ctaWrapRef.current && sectionRef.current) {
        gsap.to(ctaWrapRef.current, {
          y: -45,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-white text-[#1C1D20] px-6 py-24 md:px-24 md:py-40"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
        {/* Left Editorial Statement + Restrained Tech Stack Row */}
        <div className="md:col-span-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#1C1D20]/45 font-medium mb-5">
            BE Computer Engineering (AI &amp; ML) · Introduction
          </p>

          <h2
            ref={wordsRef}
            className="text-[1.95rem] sm:text-4xl md:text-[2.9rem] font-normal leading-[1.22] tracking-[-0.02em] text-[#1C1D20]"
          >
            {INTRO_TOKENS.map((token, idx) => (
              <span
                key={idx}
                className={`span-line mr-[0.26em] ${
                  token.emphasis === "serif-accent"
                    ? "font-serif italic font-normal text-[#455CE9] px-[0.05em] -mx-[0.05em] pt-[3px] -mt-[3px]"
                    : token.emphasis === "name"
                      ? "font-medium text-[#1C1D20]"
                      : ""
                }`}
              >
                <span
                  className={`span-line-inner ${
                    token.emphasis === "serif-accent"
                      ? "serif-word-highlight bg-no-repeat pb-[2px] transition-[letter-spacing] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:tracking-[0.01em]"
                      : ""
                  }`}
                  style={
                    token.emphasis === "serif-accent"
                      ? {
                          backgroundImage:
                            "linear-gradient(currentColor, currentColor)",
                          backgroundPosition: "0 92%",
                          backgroundSize: "0% 1.5px",
                        }
                      : undefined
                  }
                >
                  {token.text}
                </span>
              </span>
            ))}
          </h2>

          {/* Restrained Horizontal Verified Technology Stack Row */}
          <div
            ref={stackRef}
            className="mt-10 pt-6 border-t border-[#1C1D20]/12"
          >
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 font-medium mb-3.5">
              Core Stack
            </p>
            <ul className="flex flex-wrap items-center gap-2.5">
              {VERIFIED_STACK.map((tech) => (
                <li
                  key={tech.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1D20]/15 bg-white px-3.5 py-1 text-xs md:text-[13px] font-normal text-[#1C1D20]/80 transition-all duration-300 ease-out hover:border-[#455CE9] hover:text-[#455CE9] hover:-translate-y-0.5 cursor-default"
                >
                  <TechLogo name={tech.tech} size={13} />
                  <span>{tech.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Supporting Paragraph + Protected Parallax Magnetic Circular Button */}
        <div className="md:col-span-4 flex flex-col justify-between gap-12 md:pt-8">
          <p
            ref={paraRef}
            className="text-base md:text-[1.06rem] text-[#1C1D20]/75 leading-[1.68]"
          >
            I&apos;m a BE Computer Engineering (AI &amp; ML) student focused on
            AI/ML systems and full-stack software engineering—turning complex
            ideas into clean, dependable products.
          </p>

          <div ref={ctaWrapRef} className="md:pt-4">
            <MagneticButton
              onClick={() => navigateWithTransition("/about", "About")}
              strength={85}
              strengthText={42}
              fillColor="#455CE9"
              className="h-40 w-40 md:h-44 md:w-44 rounded-full bg-[#1C1D20] text-sm md:text-base font-normal text-white shadow-xl"
            >
              About me
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
