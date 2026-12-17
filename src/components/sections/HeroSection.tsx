"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const { navigateWithTransition } = usePageTransition();
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<SVGSVGElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance rise
      gsap.fromTo(
        "[data-hero-rise]",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.35,
          stagger: 0.08,
          delay: 1.15,
          ease: "expo.out",
        }
      );

      // Portrait subtle scroll parallax
      if (portraitRef.current && heroRef.current) {
        gsap.to(portraitRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Arrow subtle scrub rotation on scroll
      if (arrowRef.current && heroRef.current) {
        gsap.to(arrowRef.current, {
          rotation: 45,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      // Bulletproof infinite marquee + globe using gsap.ticker (never freezes at 0 on reverse scroll)
      let xPercent = 0;
      let globeRot = 0;
      let direction = 1; // 1 = left on scroll down, -1 = right on scroll up
      const velocityState = { boost: 0 };

      const tick = (_time: number, deltaTime: number) => {
        const dt = Math.min(deltaTime / 16.667, 3); // normalized to 60fps
        const speedFactor = 1 + velocityState.boost;

        // Smooth marquee motion (~0.055% per frame at 1x -> ~15s loop, speeds up smoothly on scroll)
        xPercent -= 0.055 * direction * speedFactor * dt;
        if (xPercent <= -50) xPercent += 50;
        if (xPercent > 0) xPercent -= 50;

        if (marqueeTrackRef.current) {
          gsap.set(marqueeTrackRef.current, { xPercent });
        }

        // Continuous globe rotation that also accelerates smoothly on scroll
        globeRot = (globeRot + 0.6 * speedFactor * dt) % 360;
        if (globeRef.current) {
          gsap.set(globeRef.current, { rotation: globeRot });
        }
      };

      gsap.ticker.add(tick);

      let resetTimer: ReturnType<typeof setTimeout> | null = null;
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (self.direction !== 0) {
            direction = self.direction;
          }
          const velocity = Math.abs(self.getVelocity());
          const targetBoost = Math.min(velocity / 150, 9);

          gsap.to(velocityState, {
            boost: targetBoost,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });

          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            gsap.to(velocityState, {
              boost: 0,
              duration: 0.9,
              ease: "power3.out",
              overwrite: "auto",
            });
          }, 100);
        },
      });

      return () => {
        gsap.ticker.remove(tick);
        if (resetTimer) clearTimeout(resetTimer);
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      id="top"
      ref={heroRef}
      className="relative flex h-screen min-h-[680px] flex-col justify-between bg-[#828282] text-white overflow-hidden"
    >
      {/* Full-bleed Hero Portrait with Scroll Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={portraitRef}
          src="/images/hero-portrait.jpg"
          alt="Sajit Thakur — Computer Science Engineering Student and AI/ML Developer portrait"
          fetchPriority="high"
          decoding="async"
          className="h-[108%] w-full object-cover object-top select-none will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
      </div>

      {/* Top Header */}
      <div className="relative z-20 flex items-center justify-between px-6 py-7 md:px-12 md:py-8">
        <Magnetic strength={20} strengthText={10}>
          <a
            href="#top"
            className="group flex items-center gap-2 text-sm md:text-[17px] font-normal tracking-tight"
          >
            <span className="inline-block transition-transform duration-500 ease-out group-hover:rotate-[360deg]">
              ©
            </span>
            <span className="relative inline-block overflow-hidden h-[1.35em] w-[10.5ch]">
              <span className="flex whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-[6.2ch]">
                <span className="pr-[0.45ch]">Code by</span>
                <span>Sajit</span>
                <span className="pl-[1ch]">Thakur</span>
              </span>
            </span>
          </a>
        </Magnetic>

        <nav aria-label="Primary navigation" className="flex items-center gap-7 md:gap-10 text-sm md:text-[17px] font-normal">
          <Magnetic strength={20} strengthText={10}>
            <Link
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition("/work", "Work");
              }}
              className="nav-link-dot"
            >
              Work
            </Link>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <Link
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition("/about", "About");
              }}
              className="nav-link-dot"
            >
              About
            </Link>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <Link
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition("/contact", "Contact");
              }}
              className="nav-link-dot"
            >
              Contact
            </Link>
          </Magnetic>
        </nav>
      </div>

      {/* Middle Row: Sleek Located-in-the-India Pill + Right Role Text */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between pr-6 md:pr-[10vw] my-auto">
        {/* Exact Dennis Snellenberg Pill Proportions */}
        <div
          data-hero-rise
          className="inline-flex items-center gap-6 md:gap-7 rounded-r-full bg-[#1C1D20] pl-7 pr-3 py-2.5 md:pl-10 md:pr-3 md:py-3 text-white shadow-2xl w-fit"
        >
          <span className="text-sm md:text-[15px] font-normal leading-[1.22] tracking-tight text-white/95">
            Located
            <br />
            in the
            <br />
            India
          </span>
          <div className="flex h-14 w-14 md:h-[4.25rem] md:w-[4.25rem] items-center justify-center rounded-full bg-[#999D9E]">
            {/* Custom wireframe globe matching Dennis Snellenberg */}
            <svg
              ref={globeRef}
              viewBox="0 0 36 36"
              fill="none"
              className="h-7 w-7 md:h-8 md:w-8 text-white will-change-transform"
            >
              <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1.35" />
              <ellipse cx="18" cy="18" rx="6.5" ry="14" stroke="currentColor" strokeWidth="1.35" />
              <line x1="4" y1="18" x2="32" y2="18" stroke="currentColor" strokeWidth="1.35" />
              <path d="M6.5 11.5C10 13.2 13.8 14 18 14C22.2 14 26 13.2 29.5 11.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M6.5 24.5C10 22.8 13.8 22 18 22C22.2 22 26 22.8 29.5 24.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </div>
        </div>

        {/* Right Editorial Role & Small Crisp Arrow */}
        <div data-hero-rise className="mt-10 md:mt-0 pl-6 md:pl-0">
          <ArrowDownRight
            ref={arrowRef}
            className="h-5 w-5 md:h-6 md:w-6 mb-10 md:mb-14 stroke-[1.5] text-white"
          />
          <p className="text-2xl md:text-[2.15rem] font-normal leading-[1.22] tracking-tight">
            AI Engineer
            <br />
            &amp; Full-Stack Builder
          </p>
        </div>
      </div>

      {/* Giant Reverse-on-Scroll Marquee Name (Positioned cleanly above bottom edge like Dennis) */}
      <div
        data-hero-rise
        className="relative z-10 pb-12 md:pb-[9vh] select-none overflow-hidden"
      >
        <div
          ref={marqueeTrackRef}
          className="flex w-max whitespace-nowrap will-change-transform"
        >
          <h1 className="text-[15vw] md:text-[12.2vw] font-normal leading-[0.95] tracking-[-0.03em] pr-12">
            Thakur Sajit Sanjay —
          </h1>
          <span
            aria-hidden="true"
            className="text-[15vw] md:text-[12.2vw] font-normal leading-[0.95] tracking-[-0.03em] pr-12"
          >
            Thakur Sajit Sanjay —
          </span>
        </div>
      </div>
    </header>
  );
}
