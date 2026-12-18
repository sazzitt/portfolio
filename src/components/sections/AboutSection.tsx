"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePageTransition } from "@/components/layout/TransitionContext";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "Hi, I'm Sajit Thakur — a BE Computer Engineering (AI & ML) student building practical AI products and modern web software.".split(
    " "
  );

export default function AboutSection() {
  const { navigateWithTransition } = usePageTransition();
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (wordsRef.current) {
        gsap.fromTo(
          wordsRef.current.querySelectorAll(".span-line-inner"),
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.018,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wordsRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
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
        {/* Left Word-by-Word Masked Statement */}
        <div className="md:col-span-8">
          <h2
            ref={wordsRef}
            className="text-3xl sm:text-4xl md:text-[2.85rem] font-normal leading-[1.22] tracking-tight"
          >
            {STATEMENT_WORDS.map((word, idx) => (
              <span key={idx} className="span-line mr-[0.26em]">
                <span className="span-line-inner">{word}</span>
              </span>
            ))}
          </h2>
        </div>

        {/* Right Paragraph + Parallax Magnetic Circular Button */}
        <div className="md:col-span-4 flex flex-col justify-between gap-12">
          <p
            ref={paraRef}
            className="text-base md:text-[1.05rem] text-[#1C1D20]/75 leading-relaxed"
          >
            As an aspiring AI Engineer and Software Developer, I enjoy combining
            AI/ML workflows, clean backend logic, and TypeScript/Next.js
            engineering to build software that solves real problems cleanly.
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
