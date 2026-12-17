"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Globe } from "lucide-react";
import Magnetic from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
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
        { y: 60, opacity: 0 },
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
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Continuous Globe rotation (speeds up smoothly on scroll)
      const globeAnim = globeRef.current
        ? gsap.to(globeRef.current, {
            rotation: 360,
            repeat: -1,
            duration: 9,
            ease: "none",
          })
        : null;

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

      // Velocity-reactive GSAP marquee & globe: fast scroll = fast movement, slow scroll = smooth slow drift
      let resetTimer: ReturnType<typeof setTimeout> | null = null;
      if (marqueeTrackRef.current) {
        const marqueeAnim = gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 14,
          ease: "none",
        });

        let direction = 1;

        ScrollTrigger.create({
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            if (self.direction !== 0) {
              direction = self.direction;
            }
            const velocity = Math.abs(self.getVelocity());
            const boost = Math.min(velocity / 160, 10);
            const targetScale = direction * (1 + boost);

            gsap.to(marqueeAnim, {
              timeScale: targetScale,
              duration: 0.25,
              ease: "power2.out",
              overwrite: "auto",
            });

            if (globeAnim) {
              gsap.to(globeAnim, {
                timeScale: 1 + Math.min(velocity / 140, 8),
                duration: 0.25,
                ease: "power2.out",
                overwrite: "auto",
              });
            }

            if (resetTimer) clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
              gsap.to(marqueeAnim, {
                timeScale: direction,
                duration: 0.9,
                ease: "power3.out",
                overwrite: "auto",
              });
              if (globeAnim) {
                gsap.to(globeAnim, {
                  timeScale: 1,
                  duration: 0.9,
                  ease: "power3.out",
                  overwrite: "auto",
                });
              }
            }, 120);
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      id="top"
      ref={heroRef}
      className="relative flex min-h-[108vh] flex-col justify-between bg-[#828282] text-white overflow-hidden"
    >
      {/* Full-bleed Hero Portrait with Scroll Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={portraitRef}
          src="/hero-portrait.jpg"
          alt="Thakur Sajit Sanjay"
          className="h-[112%] w-full object-cover object-top select-none will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />
      </div>

      {/* Top Header */}
      <div className="relative z-20 flex items-center justify-between px-6 py-7 md:px-14">
        <Magnetic strength={20} strengthText={10}>
          <a
            href="#top"
            className="group flex items-center gap-2 text-sm md:text-base font-normal tracking-tight"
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

        <nav className="flex items-center gap-7 md:gap-10 text-sm md:text-base font-normal">
          <Magnetic strength={20} strengthText={10}>
            <a href="#work" className="nav-link-dot">
              Work
            </a>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <a href="#about" className="nav-link-dot">
              About
            </a>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <a href="#contact" className="nav-link-dot">
              Contact
            </a>
          </Magnetic>
        </nav>
      </div>

      {/* Middle Row: Located in India Hanger + Right Role Text */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between pr-6 md:pr-14 my-auto pt-8">
        <div
          data-hero-rise
          className="inline-flex items-center gap-6 md:gap-8 rounded-r-full bg-[#1C1D20] pl-8 pr-4 py-4 md:pl-12 md:pr-5 md:py-5 text-white shadow-2xl w-fit"
        >
          <span className="text-base md:text-lg font-normal leading-[1.25] tracking-tight text-white">
            Located
            <br />
            in the
            <br />
            India
          </span>
          <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-[#999D9E]">
            <Globe
              ref={globeRef}
              className="h-8 w-8 md:h-9 md:w-9 text-white stroke-[1.25]"
            />
          </div>
        </div>

        <div data-hero-rise className="mt-10 md:mt-0 pl-6 md:pl-0">
          <ArrowDownRight
            ref={arrowRef}
            className="h-8 w-8 mb-6 stroke-[1.35] text-white"
          />
          <p className="text-2xl md:text-4xl font-normal leading-snug tracking-tight">
            AI Engineer
            <br />
            &amp; Full-Stack Builder
          </p>
        </div>
      </div>

      {/* Giant Reverse-on-Scroll Marquee Name */}
      <div
        data-hero-rise
        className="relative z-10 pb-10 md:pb-14 select-none overflow-hidden"
      >
        <div ref={marqueeTrackRef} className="flex w-max whitespace-nowrap will-change-transform">
          <h1 className="text-[16vw] md:text-[13.5vw] font-normal leading-none tracking-tighter pr-14">
            Thakur Sajit Sanjay —
          </h1>
          <h1
            aria-hidden="true"
            className="text-[16vw] md:text-[13.5vw] font-normal leading-none tracking-tighter pr-14"
          >
            Thakur Sajit Sanjay —
          </h1>
        </div>
      </div>
    </header>
  );
}
