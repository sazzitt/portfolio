"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  DEPLOYED_PROJECTS,
  getNextProject,
  getProjectBySlug,
  type CaseStudyShowcase,
} from "@/data/projects";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface MacBookFrameProps {
  title: string;
  videoSrc?: string;
  poster?: string;
  iframeSrc?: string;
}

function MacBookFrame({ title, videoSrc, poster, iframeSrc }: MacBookFrameProps) {
  return (
    <div className="relative mx-auto w-full select-none">
      {/* Screen Lid */}
      <div className="relative mx-auto w-[84%] sm:w-[82%]">
        {/* Outer Brushed Aluminum Shell Rim */}
        <div
          className="rounded-t-[1rem] sm:rounded-t-[1.6rem] md:rounded-t-[2rem] p-[2px] sm:p-[2.5px] pb-0 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
          style={{
            background:
              "linear-gradient(180deg, #9EA2AA 0%, #585B61 45%, #2A2C30 100%)",
          }}
        >
          {/* Sleek Jet-Black Glass Bezel */}
          <div className="relative rounded-t-[0.9rem] sm:rounded-t-[1.45rem] md:rounded-t-[1.85rem] bg-[#0A0B0D] px-[1.6%] pt-[1.8%] pb-[2.2%]">
            {/* Subtle Centered Camera / Sensor Notch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 z-10 flex h-[11px] sm:h-[16px] md:h-[20px] w-[14%] items-center justify-center rounded-b-[4px] sm:rounded-b-[6px] bg-[#0A0B0D]"
            >
              <span className="h-[3px] w-[3px] sm:h-[4px] sm:w-[4px] rounded-full bg-[#242830] ring-1 ring-[#3D434F]/50" />
            </div>

            {/* Screen Viewport (16:10) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[0.35rem] sm:rounded-t-[0.5rem] rounded-b-[2px] bg-[#0D0F12]">
              {videoSrc ? (
                <video
                  src={videoSrc}
                  poster={poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={title}
                  className="block h-full w-full object-cover object-top bg-[#0D0F12]"
                />
              ) : (
                <iframe
                  src={iframeSrc}
                  title={title}
                  className="h-full w-full border-0 bg-white"
                  loading="lazy"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Wide Brushed Aluminum Base Chassis */}
      <div className="relative z-10 -mt-[1px] w-full">
        {/* Top Metallic Deck Edge */}
        <div
          className="relative h-[10px] sm:h-[16px] md:h-[20px] w-full rounded-t-[2px] rounded-b-[4px] sm:rounded-b-[6px]"
          style={{
            background:
              "linear-gradient(90deg, #4B4E54 0%, #8E929A 3%, #C4C7CD 9%, #9EA2AA 22%, #C9CCD2 42%, #D4D7DC 50%, #C9CCD2 58%, #9EA2AA 78%, #C4C7CD 91%, #8E929A 97%, #4B4E54 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.72), inset 0 -1px 0 rgba(0,0,0,0.28)",
          }}
        >
          {/* Centered Thumb-Open Recessed Notch */}
          <div
            aria-hidden="true"
            className="mx-auto h-[55%] w-[14%] rounded-b-[6px] sm:rounded-b-[10px]"
            style={{
              background:
                "linear-gradient(180deg, #62666D 0%, #8D9199 60%, #A9ADB5 100%)",
              boxShadow:
                "inset 0 1px 2px rgba(0,0,0,0.4), inset 0 -1px 0 rgba(255,255,255,0.35)",
            }}
          />
        </div>

        {/* Tapered Dark Underside Lip + Left/Right Rubber Feet */}
        <div className="relative mx-auto w-[96.5%]">
          <div
            className="h-[4px] sm:h-[6px] md:h-[8px] w-full rounded-b-[12px] sm:rounded-b-[18px]"
            style={{
              background:
                "linear-gradient(180deg, #52555C 0%, #2B2D32 55%, #16171A 100%)",
            }}
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-[2px] left-[6%] h-[2px] sm:h-[3px] w-[7%] rounded-b-full bg-[#1C1D20]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-[2px] right-[6%] h-[2px] sm:h-[3px] w-[7%] rounded-b-full bg-[#1C1D20]"
          />
        </div>

        {/* Soft Grounding Studio Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto -mt-1 h-4 sm:h-6 w-[92%] rounded-full bg-black/25 blur-xl"
        />
      </div>
    </div>
  );
}

interface SubSectionReelFrameProps {
  title: string;
  subSections: CaseStudyShowcase["subSections"];
  liveUrl: string;
}

function SubSectionReelFrame({
  title,
  subSections,
  liveUrl,
}: SubSectionReelFrameProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || subSections.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % subSections.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [isPaused, subSections.length]);

  const active = subSections[activeIndex] ?? subSections[0];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto w-full max-w-[82%] aspect-[16/9] overflow-hidden rounded-[4px] bg-[#0B1113] text-white shadow-[0_30px_80px_-28px_rgba(0,0,0,0.5)] select-none"
    >
      {/* Subtle Ambient Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,rgba(11,17,19,0.92)_72%)]"
      />

      {/* Centered Top Wordmark */}
      <div className="relative z-20 flex items-center justify-center pt-5 sm:pt-8 md:pt-10">
        <span className="text-xs sm:text-sm md:text-base font-medium uppercase tracking-[0.26em] text-white/90">
          {title}
        </span>
      </div>

      {/* Centered Vertical Editorial Preview Card (Behind Sub-Section Titles) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="relative w-[28%] sm:w-[24%] md:w-[22%] aspect-[3/4] overflow-hidden rounded-[2px] shadow-2xl ring-1 ring-white/10">
          {subSections.map((item, idx) => (
            <img
              key={item.label}
              src={item.image}
              alt={`${title} — ${item.label}`}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                idx === activeIndex
                  ? "opacity-90 scale-100"
                  : "opacity-0 scale-105"
              }`}
            />
          ))}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/25"
          />
        </div>
      </div>

      {/* Flexing Horizontal Sub-Section Word Row (Matches Dennis TWICE Reel) */}
      <div className="absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-8 md:px-12">
        <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-7 md:gap-x-10 gap-y-2">
          {subSections.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.label}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`relative cursor-pointer text-sm sm:text-xl md:text-3xl lg:text-4xl font-semibold uppercase tracking-[0.04em] transition-all duration-500 ${
                  isActive
                    ? "text-white scale-105"
                    : "text-white/55 hover:text-white/85"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute -bottom-1.5 left-0 right-0 h-[2px] bg-white origin-left transition-transform duration-500 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Meta Caption Bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-4 py-3 sm:px-7 sm:py-5 md:px-10 md:py-6 text-[9px] sm:text-[11px] uppercase tracking-[0.18em] text-white/60">
        <span>{active.caption}</span>
        <div className="hidden sm:flex items-center gap-2">
          {subSections.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              aria-label={`Show ${item.label}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? "w-6 bg-white" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors"
        >
          <span>Explore</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

function CaseStudyContent() {
  const params = useParams<{ slug: string }>();
  const { navigateWithTransition } = usePageTransition();

  const slug = typeof params?.slug === "string" ? params.slug : "briefready";
  const project = getProjectBySlug(slug) ?? DEPLOYED_PROJECTS[0];
  const nextProject = getNextProject(project.slug);
  const showcase = project.showcase;

  const [nextHover, setNextHover] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const pageRef = useRef<HTMLElement>(null);
  const liveBtnRef = useRef<HTMLDivElement>(null);
  const heroBannerRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const laptop1Ref = useRef<HTMLDivElement>(null);
  const subReelRef = useRef<HTMLDivElement>(null);
  const laptop2Ref = useRef<HTMLDivElement>(null);
  const mobileBandRef = useRef<HTMLElement>(null);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);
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

      if (heroImgRef.current && heroBannerRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: heroBannerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      } else if (heroBannerRef.current) {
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

      [laptop1Ref.current, subReelRef.current, laptop2Ref.current].forEach(
        (el) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { y: 55, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      );

      // Opposing vertical scroll parallax on the 3 mobile frames (Matches Dennis TWICE video)
      if (mobileBandRef.current) {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 640px)", () => {
          const ranges: [number, number][] = [
            [-28, 28],
            [72, -32],
            [-22, 24],
          ];
          mobileCardRefs.current.forEach((card, idx) => {
            if (!card) return;
            const [fromY, toY] = ranges[idx] ?? [0, 0];
            gsap.fromTo(
              card,
              { y: fromY },
              {
                y: toY,
                ease: "none",
                scrollTrigger: {
                  trigger: mobileBandRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          });
        });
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
            <span>Code by Sajit</span>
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

      {/* 1. Full-Width Hero Editorial Image Banner (or Typographic Banner) */}
      <section className="mx-auto max-w-6xl px-6 md:px-14 pb-20 md:pb-28">
        {showcase ? (
          <div
            ref={heroBannerRef}
            className="relative overflow-hidden rounded-sm min-h-[54vh] sm:min-h-[64vh] md:min-h-[74vh] flex items-end justify-center shadow-xl bg-[#1C1D20]"
          >
            <img
              ref={heroImgRef}
              src={showcase.heroImage}
              alt={`${project.title} editorial showcase`}
              className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
            />
            <div className="relative z-10 pb-10 sm:pb-14 md:pb-16 text-center px-6">
              <h2 className="text-5xl sm:text-7xl md:text-[5.5rem] font-semibold tracking-tight leading-none text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
                {project.title}
              </h2>
            </div>
          </div>
        ) : (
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
        )}
      </section>

      {showcase ? (
        <>
          {/* 2. MacBook Pro #1 — Landing Page Walkthrough Video */}
          <section
            className="w-full px-4 py-20 sm:px-8 md:px-14 md:py-28"
            style={{ backgroundColor: project.bandBg }}
          >
            <div ref={laptop1Ref} className="mx-auto max-w-6xl">
              <div className="mx-auto mb-8 flex max-w-[82%] items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/60">
                <span>Landing Experience</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1C1D20] hover:text-[#455CE9] transition-colors"
                >
                  <span>Open Live Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <MacBookFrame
                title={`${project.title} landing page walkthrough`}
                videoSrc={showcase.landingVideo}
                poster={project.image}
              />
            </div>
          </section>

          {/* 3. Sub-Section Showcase Reel Frame (Flexing Sections) */}
          <section
            className="w-full px-4 py-16 sm:px-8 md:px-14 md:py-24"
            style={{ backgroundColor: project.bandBg }}
          >
            <div ref={subReelRef} className="mx-auto max-w-6xl">
              <SubSectionReelFrame
                title={project.title}
                subSections={showcase.subSections}
                liveUrl={project.liveUrl}
              />
            </div>
          </section>

          {/* 4. Full-Screen Edge-to-Edge Background Video Band */}
          <section className="relative h-screen w-full overflow-hidden bg-[#0D0F12]">
            <video
              src={showcase.reelVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label={`${project.title} cinematic background reel`}
              className="block h-full w-full object-cover"
            />
          </section>

          {/* 5. MacBook Pro #2 — Workspace Sub-Sections Video */}
          <section
            className="w-full px-4 py-20 sm:px-8 md:px-14 md:py-28"
            style={{ backgroundColor: project.bandBg }}
          >
            <div ref={laptop2Ref} className="mx-auto max-w-6xl">
              <div className="mx-auto mb-8 flex max-w-[82%] items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/60">
                <span>Product Workspace &amp; Sub-Sections</span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1C1D20] hover:text-[#455CE9] transition-colors"
                >
                  <span>View Source</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <MacBookFrame
                title={`${project.title} workspace sub-sections walkthrough`}
                videoSrc={showcase.workspaceVideo}
                poster={project.highlights[0]?.image ?? project.image}
              />
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Default MacBook Pro Live Preview for projects without custom video reel */}
          <section
            className="px-4 py-20 sm:px-8 md:px-14 md:py-32"
            style={{ backgroundColor: project.bandBg }}
          >
            <div ref={laptop1Ref} className="mx-auto max-w-6xl">
              <div className="mx-auto mb-8 flex max-w-[82%] items-center justify-between text-xs uppercase tracking-[0.18em] text-[#1C1D20]/60">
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

              <MacBookFrame
                title={`${project.title} live preview`}
                iframeSrc={project.liveUrl}
              />
            </div>
          </section>

          {/* Challenge & Solution */}
          <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 md:px-14 md:pt-28 md:pb-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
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
          </section>
        </>
      )}

      {/* 6. Full-Bleed 3 Mobile Screens Showcase with Scroll-Parallax Animation */}
      <section
        ref={mobileBandRef}
        className={`w-full overflow-hidden py-20 sm:py-28 md:py-36 ${
          showcase ? "pt-8 sm:pt-12 md:pt-16" : ""
        }`}
        style={{ backgroundColor: project.bandBg }}
      >
        <div className="mx-auto max-w-6xl px-8 sm:px-10 md:px-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 md:gap-12 lg:gap-16 items-center">
            {project.highlights.map((item, idx) => (
              <div
                key={item.title}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                className="mx-auto w-full max-w-[290px] sm:max-w-none will-change-transform"
              >
                <div className="overflow-hidden rounded-[6px] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.32)] transition-transform duration-500 ease-out hover:-translate-y-1.5">
                  <img
                    src={item.image}
                    alt={`${project.title} — ${item.title} mobile view`}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[390/844] w-full object-cover object-top"
                  />
                </div>
              </div>
            ))}
          </div>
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
            className="rounded-div"
            style={{ bottom: "0%", backgroundColor: project.bandBg }}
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
