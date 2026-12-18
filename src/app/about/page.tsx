"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Globe, Sparkles } from "lucide-react";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import FooterSection from "@/components/layout/FooterSection";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const { navigateWithTransition } = usePageTransition();
  const pageRef = useRef<HTMLElement>(null);
  const globeWrapRef = useRef<HTMLDivElement>(null);
  const globeIconRef = useRef<SVGSVGElement>(null);
  const photo1Ref = useRef<HTMLImageElement>(null);
  const photo2Ref = useRef<HTMLImageElement>(null);
  const sealRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-about-rise]",
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      // Continuous globe rotation + scroll velocity boost
      const globeSpin = globeIconRef.current
        ? gsap.to(globeIconRef.current, {
            rotation: 360,
            repeat: -1,
            duration: 9,
            ease: "none",
          })
        : null;

      if (globeWrapRef.current && pageRef.current) {
        gsap.fromTo(
          globeWrapRef.current,
          { x: -45 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: pageRef.current,
              start: "top top",
              end: "40% top",
              scrub: true,
            },
          }
        );
      }

      // Smooth parallax on both About portraits
      if (photo1Ref.current) {
        gsap.fromTo(
          photo1Ref.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: photo1Ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (photo2Ref.current) {
        gsap.fromTo(
          photo2Ref.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: photo2Ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Rotating circular seal badge
      if (sealRef.current) {
        gsap.to(sealRef.current, {
          rotation: 360,
          repeat: -1,
          duration: 18,
          ease: "none",
        });
      }

      // Service columns reveal
      gsap.fromTo(
        "[data-service-col]",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-services-grid]",
            start: "top 82%",
            once: true,
          },
        }
      );

      // Speed up globe briefly on scroll
      let resetTimer: ReturnType<typeof setTimeout> | null = null;
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (!globeSpin) return;
          const velocity = Math.abs(self.getVelocity());
          gsap.to(globeSpin, {
            timeScale: 1 + Math.min(velocity / 140, 8),
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            gsap.to(globeSpin, {
              timeScale: 1,
              duration: 0.9,
              ease: "power3.out",
              overwrite: "auto",
            });
          }, 120);
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="min-h-screen w-full bg-white text-[#1C1D20] overflow-x-clip">
      {/* Top Header */}
      <header className="flex items-center justify-between px-6 py-7 md:px-14">
        <Magnetic strength={20} strengthText={10}>
          <button
            type="button"
            onClick={() => navigateWithTransition("/", "Home")}
            className="group flex items-center gap-2 text-sm md:text-base font-normal tracking-tight cursor-pointer"
          >
            <span className="inline-block transition-transform duration-500 ease-out group-hover:rotate-[360deg]">
              ©
            </span>
            <span className="relative inline-block overflow-hidden h-[1.35em] w-[10.5ch] text-left">
              <span className="flex whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-[6.2ch]">
                <span className="pr-[0.45ch]">Code by</span>
                <span>Sajit</span>
                <span className="pl-[1ch]">Thakur</span>
              </span>
            </span>
          </button>
        </Magnetic>

        <nav className="flex items-center gap-7 md:gap-10 text-sm md:text-base font-normal">
          <Magnetic strength={20} strengthText={10}>
            <button
              type="button"
              onClick={() => navigateWithTransition("/work", "Work")}
              className="nav-link-dot cursor-pointer"
            >
              Work
            </button>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <span className="relative inline-block cursor-default">
              <span>About</span>
              <span className="absolute left-1/2 -bottom-2.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1C1D20]" />
            </span>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <button
              type="button"
              onClick={() => navigateWithTransition("/contact", "Contact")}
              className="nav-link-dot cursor-pointer"
            >
              Contact
            </button>
          </Magnetic>
        </nav>
      </header>

      {/* Hero Headline + Divider Straddled by Rotating Blue Globe */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-16 md:px-14 md:pt-28 md:pb-24">
        <h1
          data-about-rise
          className="text-5xl sm:text-7xl md:text-[5.5rem] font-normal tracking-tight leading-[1.06] max-w-4xl mb-20 md:mb-28"
        >
          Building intelligent AI
          <br />
          for the digital world
        </h1>

        <div className="relative">
          <div className="stripe" />
          <div
            ref={globeWrapRef}
            className="hidden sm:block absolute right-10 md:right-20 top-0 -translate-y-1/2 z-10 will-change-transform"
          >
            <div className="flex h-36 w-36 md:h-44 md:w-44 items-center justify-center rounded-full bg-[#455CE9] shadow-2xl">
              <Globe
                ref={globeIconRef}
                className="h-14 w-14 md:h-16 md:w-16 text-white stroke-[1.1]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bio + Outdoor Sunset Portrait (about-2.jpg) */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-14 md:pb-36">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-14 items-start">
          <div data-about-rise className="md:col-span-4 pt-2">
            <ArrowDownRight className="h-5 w-5 mb-12 text-[#1C1D20] stroke-[1.5]" />
            <p className="text-base md:text-lg leading-relaxed text-[#1C1D20]/85 mb-6">
              I&apos;m <strong>Sajit Thakur</strong>, a BE Computer Engineering
              (AI &amp; ML) student at VIVA Institute of Technology and an
              aspiring AI Engineer and Software Developer from India.
            </p>
            <p className="text-base leading-relaxed text-[#1C1D20]/75 mb-8">
              Through my Full Stack Web Development internship at Internmo Pvt.
              Ltd., national hackathons, and deployed products like BriefReady,
              SkillMate, and PaisaPlot, I focus on turning AI/ML ideas into fast,
              dependable software.
            </p>
            <p className="text-sm text-[#1C1D20]/50">
              Always learning &amp; building
              <span className="inline-block animate-pulse">...</span>
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#E9EAEB]">
              <img
                ref={photo1Ref}
                src="/images/about-2.jpg"
                alt="Sajit Thakur — Computer Science Engineering Student and AI/ML developer outdoors"
                decoding="async"
                className="h-[114%] w-full object-cover object-center -mt-[7%] will-change-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* "I can help you with ..." 3-Column Section */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-14 md:pb-36">
        <h2 className="text-4xl sm:text-5xl md:text-[3.5rem] font-normal tracking-tight mb-16 md:mb-20">
          I can help you with{" "}
          <span className="inline-flex gap-1 text-[#1C1D20]/70">
            <span className="animate-pulse">.</span>
            <span className="animate-pulse [animation-delay:200ms]">.</span>
            <span className="animate-pulse [animation-delay:400ms]">.</span>
          </span>
        </h2>

        <div
          data-services-grid
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10"
        >
          <div data-service-col>
            <p className="text-xs text-[#1C1D20]/45 mb-5">01</p>
            <div className="stripe mb-8" />
            <h3 className="text-2xl md:text-3xl font-normal tracking-tight mb-5">
              AI &amp; LLM Systems
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/75">
              With a strong foundation in Python and LLM pipelines, I build
              reliable AI workflows—from requirement classification and smart
              extraction to automated product assistants.
            </p>
          </div>

          <div data-service-col>
            <p className="text-xs text-[#1C1D20]/45 mb-5">02</p>
            <div className="stripe mb-8" />
            <h3 className="text-2xl md:text-3xl font-normal tracking-tight mb-5">
              Development
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/75">
              I build scalable full-stack web apps from scratch that pair clean
              engineering with high-craft motion. My focus is on TypeScript,
              Next.js, smooth transitions, and speed.
            </p>
          </div>

          <div data-service-col>
            <p className="text-xs text-[#1C1D20]/45 mb-5">03</p>
            <div className="stripe mb-8" />
            <h3 className="inline-flex items-center gap-2.5 text-2xl md:text-3xl font-normal tracking-tight mb-5">
              <Sparkles className="h-6 w-6 stroke-[1.5]" />
              <span>The full package</span>
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/75">
              A complete product from raw concept to live Vercel deployment—that&apos;s
              what makes my work stand out. Combining AI logic with frontend polish
              to ship software people actually enjoy using.
            </p>
          </div>
        </div>
      </section>

      {/* Formal Blazer Portrait (about-1.jpg) + Rotating Seal + Statement */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-14 md:pb-36">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="md:col-span-6">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#E9EAEB]">
              <img
                ref={photo2Ref}
                src="/images/about-1.jpg"
                alt="Sajit Thakur — AI/ML & Software Engineering developer portrait"
                loading="lazy"
                decoding="async"
                className="h-[114%] w-full object-cover object-top -mt-[7%] will-change-transform"
              />
            </div>
          </div>

          <div className="md:col-span-6 md:pl-6">
            {/* Circular Rotating Stamp Badge */}
            <div className="relative mb-10 h-28 w-28 flex items-center justify-center">
              <svg
                ref={sealRef}
                viewBox="0 0 120 120"
                className="h-full w-full text-[#1C1D20]/65"
              >
                <defs>
                  <path
                    id="circlePath"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="9.5"
                  letterSpacing="2.4"
                  fontWeight="500"
                >
                  <textPath href="#circlePath" startOffset="0%">
                    • AI ENGINEER • FULL-STACK BUILDER
                  </textPath>
                </text>
              </svg>
              <span className="absolute text-xs font-medium tracking-widest text-[#1C1D20]">
                AI
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight leading-[1.1] mb-6">
              Aspiring AI Engineer
              <br />
              &amp; Software Developer
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-[#1C1D20]/75 max-w-md">
              Currently pursuing BE Computer Engineering (AI &amp; ML) while
              exploring applied machine learning, LLM pipelines, and clean
              full-stack engineering. Every build is an opportunity to bridge
              practical AI research with real-world usability.
            </p>
          </div>
        </div>
      </section>

      {/* Education, Experience, Skills & Current Focus (Minimal Editorial Index) */}
      <section
        aria-labelledby="about-background-heading"
        className="mx-auto max-w-6xl px-6 pb-24 md:px-14 md:pb-36"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2
            id="about-background-heading"
            className="text-[11px] uppercase tracking-[0.2em] text-[#1C1D20]/50 font-medium"
          >
            Education, Experience &amp; Skills
          </h2>
          <Magnetic strength={16} strengthText={8}>
            <button
              type="button"
              onClick={() => navigateWithTransition("/certificates", "Certificates")}
              className="nav-link-dot inline-flex items-center gap-1.5 text-sm text-[#1C1D20] hover:text-[#455CE9] transition-colors cursor-pointer w-fit"
            >
              <span>View verified certificates</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </Magnetic>
        </div>

        <div className="divide-y divide-[#1C1D20]/15 border-y border-[#1C1D20]/15">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-8 md:py-10 items-start">
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="text-xs text-[#1C1D20]/40 tabular-nums">01</span>
              <span className="text-xs uppercase tracking-[0.16em] text-[#1C1D20]/55 font-medium">
                Education
              </span>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-xl md:text-2xl font-normal tracking-tight mb-2">
                BE Computer Engineering (AI &amp; ML)
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/75 max-w-2xl">
                VIVA Institute of Technology — studying core computer engineering,
                algorithms, software systems, and artificial intelligence &amp;
                machine learning foundations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-8 md:py-10 items-start">
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="text-xs text-[#1C1D20]/40 tabular-nums">02</span>
              <span className="text-xs uppercase tracking-[0.16em] text-[#1C1D20]/55 font-medium">
                Experience &amp; Milestones
              </span>
            </div>
            <div className="md:col-span-8 space-y-4">
              <div>
                <h3 className="text-xl md:text-2xl font-normal tracking-tight mb-1.5">
                  Full Stack Web Development Intern · Internmo Pvt. Ltd.
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/75 max-w-2xl">
                  Completed a 3-month internship (August 2026 – November 2026),
                  working on real-time industry projects, core domain frameworks,
                  and integrated software development workflows.
                </p>
              </div>
              <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/70 max-w-2xl">
                Led Team Skill Forger&apos;s at VighnoSpark 2.0 Hackathon
                (building SkillMate), achieved 94.45/100 in Prompt Run 2026
                (building PaisaPlot), and completed the 9-Days AI Software
                Development Bootcamp at VighnoLearn.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-8 md:py-10 items-start">
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="text-xs text-[#1C1D20]/40 tabular-nums">03</span>
              <span className="text-xs uppercase tracking-[0.16em] text-[#1C1D20]/55 font-medium">
                Skills &amp; Technologies
              </span>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-xl md:text-2xl font-normal tracking-tight mb-2">
                AI Workflows &amp; Modern Web Engineering
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/75 max-w-2xl">
                Python · TypeScript · JavaScript · Next.js (App Router) · React ·
                Tailwind CSS · GSAP · LLM &amp; Prompt Pipelines · Financial
                Simulation &amp; Full-Stack Deployment (Vercel).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-8 md:py-10 items-start">
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="text-xs text-[#1C1D20]/40 tabular-nums">04</span>
              <span className="text-xs uppercase tracking-[0.16em] text-[#1C1D20]/55 font-medium">
                Current Focus
              </span>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-xl md:text-2xl font-normal tracking-tight mb-2">
                Intelligent Software Products &amp; ML Foundations
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-[#1C1D20]/75 max-w-2xl">
                Continuously learning machine learning concepts, building structured
                LLM tools that solve real workflow bottlenecks, and refining
                production full-stack engineering skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curved Dark Footer */}
      <FooterSection />
    </main>
  );
}
