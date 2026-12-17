"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { DEPLOYED_PROJECTS, getNextProject, getProjectBySlug } from "@/data/projects";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

function CaseStudyContent() {
  const params = useParams<{ slug: string }>();
  const { navigateWithTransition } = usePageTransition();

  const slug = typeof params?.slug === "string" ? params.slug : "briefready";
  const project = getProjectBySlug(slug) ?? DEPLOYED_PROJECTS[0];
  const nextProject = getNextProject(project.slug);

  const [nextHover, setNextHover] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const pageRef = useRef<HTMLElement>(null);
  const liveBtnRef = useRef<HTMLDivElement>(null);
  const heroBannerRef = useRef<HTMLDivElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const nextCursorRef = useRef<HTMLDivElement>(null);
  const nextWrapRef = useRef<HTMLDivElement>(null);
  const nextCurveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const updateClock = () => {
      setLocalTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-case-rise]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      if (liveBtnRef.current && pageRef.current) {
        gsap.fromTo(
          liveBtnRef.current,
          { y: 30 },
          {
            y: -45,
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

      if (heroBannerRef.current) {
        gsap.fromTo(
          heroBannerRef.current,
          { scale: 0.98 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: heroBannerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (laptopRef.current) {
        gsap.fromTo(
          laptopRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: laptopRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (nextCurveRef.current && nextWrapRef.current) {
        gsap.fromTo(
          nextCurveRef.current,
          { height: "12vh" },
          {
            height: 0,
            ease: "none",
            scrollTrigger: {
              trigger: nextWrapRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug]);

  useEffect(() => {
    const cursor = nextCursorRef.current;
    if (!cursor) return;

    const xMove = gsap.quickTo(cursor, "left", { duration: 0.2, ease: "power3" });
    const yMove = gsap.quickTo(cursor, "top", { duration: 0.2, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      xMove(e.clientX);
      yMove(e.clientY);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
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
              className="relative cursor-pointer"
            >
              <span>Work</span>
              <span className="absolute left-1/2 -bottom-2.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1C1D20]" />
            </button>
          </Magnetic>
          <Magnetic strength={20} strengthText={10}>
            <button
              type="button"
              onClick={() => navigateWithTransition("/about", "About")}
              className="nav-link-dot cursor-pointer"
            >
              About
            </button>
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

      {/* Case Study Hero Title & Metadata */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-16 md:px-14 md:pt-24 md:pb-24">
        <h1
          data-case-rise
          className="text-6xl sm:text-7xl md:text-[6.5rem] font-normal tracking-tight leading-none mb-16 md:mb-24"
        >
          {project.title}
        </h1>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10">
          <div data-case-rise>
            <div className="stripe mb-5" />
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 mb-3">
              Role / Services
            </p>
            <p className="text-base md:text-lg text-[#1C1D20]">{project.role}</p>
          </div>

          <div data-case-rise>
            <div className="stripe mb-5" />
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 mb-3">
              Tech Stack
            </p>
            <p className="text-base md:text-lg text-[#1C1D20]">{project.stackLabel}</p>
          </div>

          <div data-case-rise>
            <div className="stripe mb-5" />
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 mb-3">
              Location &amp; Year
            </p>
            <p className="text-base md:text-lg text-[#1C1D20]">
              {project.location} © {project.year}
            </p>
          </div>

          {/* Straddling Magnetic Blue "Live site" Button */}
          <div
            ref={liveBtnRef}
            className="mt-6 md:mt-0 md:absolute md:right-8 md:-bottom-28 z-20"
          >
            <MagneticButton
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              strength={65}
              strengthText={30}
              fillColor="#334BD3"
              className="h-36 w-36 md:h-44 md:w-44 rounded-full bg-[#455CE9] text-sm md:text-base font-normal text-white shadow-2xl"
            >
              <span>Live site</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Full-Width Case Study Banner */}
      <section className="mx-auto max-w-6xl px-6 md:px-14 pb-20 md:pb-28">
        <div
          ref={heroBannerRef}
          className="relative overflow-hidden rounded-sm p-8 sm:p-14 md:p-20 text-white min-h-[55vh] flex flex-col justify-between shadow-xl"
          style={{ backgroundColor: project.cardBg }}
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/55">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>

          <div className="my-12 max-w-3xl">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.1] mb-6">
              {project.title}
            </h2>
            <p className="text-base sm:text-xl text-white/80 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/10 px-4 py-1.5 text-xs text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              <span>View Source</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Laptop Mockup Band with Live Deployed App Preview */}
      <section
        className="px-6 py-20 md:px-14 md:py-32"
        style={{ backgroundColor: project.bandBg }}
      >
        <div ref={laptopRef} className="mx-auto max-w-5xl">
          <div className="mb-6 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#1C1D20]/60">
            <span>Interactive Live Preview</span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#1C1D20] hover:text-[#455CE9] transition-colors"
            >
              <span>Open in New Tab</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* MacBook Bezel */}
          <div className="rounded-2xl bg-[#1C1D20] p-3 sm:p-4 shadow-2xl">
            <div className="mb-2.5 flex items-center justify-between px-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
              <span className="text-[11px] text-white/50 truncate max-w-[260px]">
                {project.liveUrl}
              </span>
              <span className="w-8" />
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-white">
              <iframe
                src={project.liveUrl}
                title={`${project.title} live preview`}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
          {/* MacBook Base Lip */}
          <div className="mx-auto h-3 w-[88%] rounded-b-xl bg-[#C9CBCF] shadow-md" />
        </div>
      </section>

      {/* Challenge & Solution + 3-Card Feature Showcase */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-14 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-20">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 mb-3">
              The Challenge
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-[#1C1D20]/85">
              {project.challenge}
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 mb-3">
              The Solution
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-[#1C1D20]/85">
              {project.solution}
            </p>
          </div>
        </div>

        {/* 3 Feature Cards (Mobile Frame Aesthetic) */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 sm:p-10 md:p-12 rounded-sm"
          style={{ backgroundColor: project.bandBg }}
        >
          {project.highlights.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-3xl border-[6px] border-[#1C1D20] bg-white p-6 shadow-xl flex flex-col justify-between min-h-[260px]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#1C1D20]/45">
                  0{idx + 1}
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
              </div>

              <div>
                <h3 className="text-xl font-medium tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#1C1D20]/70">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEXT CASE FOOTER (Exact Dennis Snellenberg Video Pattern) */}
      <div ref={nextWrapRef} className="relative bg-[#1C1D20] overflow-hidden">
        <div
          ref={nextCurveRef}
          className="rounded-div-wrap relative z-20 -mb-px bg-transparent"
          style={{ height: "12vh" }}
        >
          <div
            className="rounded-div bg-white"
            style={{ bottom: "0%" }}
          />
        </div>

        <footer className="theme-dark relative z-10 bg-[#1C1D20] text-white px-6 pt-20 pb-10 md:px-24 md:pt-28">
          <div className="mx-auto max-w-6xl">
            {/* Next Case Interactive Trigger */}
            <div
              onMouseEnter={() => setNextHover(true)}
              onMouseLeave={() => setNextHover(false)}
              onClick={() =>
                navigateWithTransition(`/work/${nextProject.slug}`, nextProject.title)
              }
              className="group relative flex flex-col items-center text-center cursor-pointer pt-4 pb-16"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-white/55 mb-6">
                Next case
              </span>

              <h2 className="text-6xl sm:text-7xl md:text-[6.5rem] font-normal tracking-tight leading-none transition-opacity duration-300 group-hover:opacity-45">
                {nextProject.title}
              </h2>

              {/* Peeking Preview Card rising from behind divider line on hover */}
              <div className="relative mt-10 w-full max-w-md h-24 overflow-hidden">
                <div
                  className={`mx-auto w-72 h-44 rounded-t-sm p-4 text-left transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] shadow-2xl ${
                    nextHover ? "translate-y-2" : "translate-y-20"
                  }`}
                  style={{ backgroundColor: nextProject.modalBg }}
                >
                  <img
                    src={nextProject.image}
                    alt={nextProject.title}
                    className="w-full h-auto rounded-[2px] shadow-md object-cover"
                  />
                </div>
                <div className="stripe absolute bottom-0 left-0" />
              </div>
            </div>

            {/* "All work" Magnetic Pill */}
            <div className="flex justify-center pt-6 pb-20">
              <MagneticButton
                onClick={() => navigateWithTransition("/work", "Work")}
                strength={30}
                strengthText={15}
                fillColor="#455CE9"
                className="rounded-full border border-white/25 px-10 py-5 text-sm md:text-base font-normal text-white hover:border-transparent"
              >
                <span className="inline-flex items-start gap-1">
                  <span>All work</span>
                  <sup className="text-[0.65em] opacity-60 font-medium">
                    {DEPLOYED_PROJECTS.length}
                  </sup>
                </span>
              </MagneticButton>
            </div>

            {/* Bottom Meta Bar */}
            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 text-sm">
              <div className="flex items-center gap-10">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-white/45 mb-2">
                    Version
                  </span>
                  <span className="text-white/90">2026 © Edition</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-white/45 mb-2">
                    Local Time
                  </span>
                  <span className="text-white/90 tabular-nums">
                    {localTime || "IST"} IST
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-white/45 mb-2">
                  Live Apps &amp; Code
                </span>
                <div className="flex flex-wrap items-center gap-6">
                  <Magnetic strength={18} strengthText={10}>
                    <button
                      type="button"
                      onClick={() => navigateWithTransition("/", "Home")}
                      className="nav-link-dot text-white hover:text-white/80 cursor-pointer"
                    >
                      Home
                    </button>
                  </Magnetic>
                  <Magnetic strength={18} strengthText={10}>
                    <a
                      href="https://github.com/sazzitt"
                      target="_blank"
                      rel="noreferrer"
                      className="nav-link-dot text-white hover:text-white/80"
                    >
                      GitHub
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Royal Blue "Next case" Cursor */}
      <div
        ref={nextCursorRef}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:flex h-24 w-24 items-center justify-center rounded-full bg-[#455CE9] text-xs font-normal text-white shadow-xl transition-transform duration-300 ease-out"
        style={{ transform: `translate(-50%, -50%) scale(${nextHover ? 1 : 0})` }}
      >
        Next case
      </div>
    </main>
  );
}

function CaseStudyFallback() {
  return (
    <main className="min-h-screen w-full bg-[#1C1D20] text-white" aria-busy="true" />
  );
}

export default function CaseStudyPage() {
  return (
    <Suspense fallback={<CaseStudyFallback />}>
      <CaseStudyContent />
    </Suspense>
  );
}
