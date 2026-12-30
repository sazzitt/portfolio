"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  CERTIFICATES,
  type Certificate,
  type CertificateCategory,
} from "@/data/certificates";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import MagneticButton from "@/components/ui/MagneticButton";
import FooterSection from "@/components/layout/FooterSection";

type FilterType = "all" | CertificateCategory;

interface CertificateCardProps {
  cert: Certificate;
  index: number;
  onSelect: (cert: Certificate) => void;
  onCursorChange: (active: boolean) => void;
}

function CertificateCard({
  cert,
  index,
  onSelect,
  onCursorChange,
}: CertificateCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const numberLabel = String(index + 1).padStart(2, "0");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotateY: nx * 5,
      rotateX: -ny * 5,
      y: -4,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });

    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(420px circle at ${
        (nx + 0.5) * 100
      }% ${(ny + 0.5) * 100}%, rgba(255,255,255,0.45), transparent 60%)`;
      sheenRef.current.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    onCursorChange(false);
    const el = frameRef.current;
    if (el) {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        y: 0,
        duration: 0.65,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <button
      type="button"
      data-cert-card
      onClick={() => {
        onCursorChange(false);
        onSelect(cert);
      }}
      onMouseEnter={() => onCursorChange(true)}
      onMouseLeave={handleMouseLeave}
      className="group block text-left cursor-pointer focus:outline-none [perspective:1200px]"
    >
      {/* Gallery Framed Preview */}
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        className="relative aspect-[4/3.55] w-full rounded-[4px] p-7 sm:p-10 md:p-11 flex flex-col justify-between mb-6 overflow-hidden border border-black/[0.06] transition-shadow duration-500 group-hover:shadow-[0_32px_64px_-22px_rgba(28,29,32,0.18)] will-change-transform"
        style={{ backgroundColor: cert.bgTint, transformStyle: "preserve-3d" }}
      >
        {/* Subtle studio light sheen */}
        <div
          ref={sheenRef}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 z-10"
        />

        {/* Top Micro Bar inside Card */}
        <div className="relative z-20 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-black/[0.07] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#1C1D20]/75 font-medium">
            <span className="text-[#1C1D20]/40 tabular-nums">{numberLabel}</span>
            <span className="h-1 w-1 rounded-full bg-[#455CE9]" />
            <span>{cert.categoryLabel}</span>
          </span>

          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm border border-black/[0.07] text-[#1C1D20] transition-all duration-400 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:bg-[#455CE9] group-hover:border-[#455CE9] group-hover:text-white group-hover:scale-105">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-400 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
          </span>
        </div>

        {/* Certificate Paper Artwork */}
        <div className="relative z-10 my-auto py-4 flex items-center justify-center">
          <div className="relative rounded-[3px] bg-white p-1.5 sm:p-2 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.28)] ring-1 ring-black/[0.07] transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:scale-[1.035]">
            <img
              src={cert.image}
              alt={`${cert.title} certificate awarded by ${cert.issuer} to Sajit Thakur`}
              loading="lazy"
              decoding="async"
              className="max-h-[210px] sm:max-h-[245px] md:max-h-[250px] w-auto object-contain rounded-[2px] block"
            />
          </div>
        </div>

        {/* Bottom Micro Footer inside Frame */}
        <div className="relative z-20 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#1C1D20]/50">
          <span>{cert.credentialId ? `ID · ${cert.credentialId}` : "Verified Credential"}</span>
          <span className="tabular-nums">{cert.date}</span>
        </div>
      </div>

      {/* Editorial Card Footer */}
      <div className="px-0.5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl md:text-[2rem] font-normal tracking-tight text-[#1C1D20] leading-snug transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-x-1.5">
            {cert.title}
          </h2>
        </div>

        {/* Animated Accent Divider */}
        <div className="relative h-[1px] w-full bg-[#1C1D20]/15 my-4 overflow-hidden">
          <span className="absolute inset-y-0 left-0 w-0 bg-[#455CE9] transition-all duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:w-full" />
        </div>

        <div className="flex items-center justify-between text-xs uppercase tracking-[0.15em] text-[#1C1D20]/55 mb-2.5">
          <span>{cert.issuer}</span>
          <span className="inline-flex items-center gap-1.5 text-[#1C1D20]/70 transition-colors duration-300 group-hover:text-[#455CE9]">
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[#1C1D20]/65 line-clamp-2">
          {cert.description}
        </p>
      </div>
    </button>
  );
}

export default function CertificatesPage() {
  const { navigateWithTransition } = usePageTransition();
  const pageRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] = useState<FilterType>("all");
  const [cursorActive, setCursorActive] = useState(false);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const counts = useMemo(
    () => ({
      internship: CERTIFICATES.filter((c) => c.category === "internship").length,
      hackathon: CERTIFICATES.filter((c) => c.category === "hackathon").length,
      bootcamp: CERTIFICATES.filter((c) => c.category === "bootcamp").length,
    }),
    []
  );

  const filteredCerts = useMemo(() => {
    if (filter === "all") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === filter);
  }, [filter]);

  const selectedIndex = useMemo(() => {
    if (!selectedCert) return -1;
    return filteredCerts.findIndex((c) => c.id === selectedCert.id);
  }, [selectedCert, filteredCerts]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-cert-rise]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll("[data-cert-card]");
    gsap.fromTo(
      cards,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [filter]);

  useEffect(() => {
    if (!cursorRef.current || !cursorLabelRef.current) return;
    const xCursor = gsap.quickTo(cursorRef.current, "left", {
      duration: 0.22,
      ease: "power3.out",
    });
    const yCursor = gsap.quickTo(cursorRef.current, "top", {
      duration: 0.22,
      ease: "power3.out",
    });
    const xLabel = gsap.quickTo(cursorLabelRef.current, "left", {
      duration: 0.18,
      ease: "power3.out",
    });
    const yLabel = gsap.quickTo(cursorLabelRef.current, "top", {
      duration: 0.18,
      ease: "power3.out",
    });

    const lastPos = { x: -1, y: -1 };

    const handleMove = (e: MouseEvent) => {
      lastPos.x = e.clientX;
      lastPos.y = e.clientY;
      xCursor(e.clientX);
      yCursor(e.clientY);
      xLabel(e.clientX);
      yLabel(e.clientY);
    };

    const handleScroll = () => {
      if (lastPos.x < 0 || !gridRef.current) return;
      const el = document.elementFromPoint(lastPos.x, lastPos.y);
      if (!el?.closest("[data-cert-card]")) {
        setCursorActive(false);
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const show = cursorActive && !selectedCert;
    gsap.to([cursorRef.current, cursorLabelRef.current], {
      scale: show ? 1 : 0,
      duration: show ? 0.35 : 0.25,
      ease: show ? "power3.out" : "power3.in",
      overwrite: "auto",
    });
  }, [cursorActive, selectedCert]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
      if (!selectedCert || filteredCerts.length < 2) return;
      if (e.key === "ArrowRight") {
        setSelectedCert(filteredCerts[(selectedIndex + 1) % filteredCerts.length]);
      } else if (e.key === "ArrowLeft") {
        setSelectedCert(
          filteredCerts[
            (selectedIndex - 1 + filteredCerts.length) % filteredCerts.length
          ]
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert, selectedIndex, filteredCerts]);

  return (
    <main
      ref={pageRef}
      className="min-h-screen w-full bg-white text-[#1C1D20] overflow-x-clip"
    >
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
              className="nav-link-dot cursor-pointer"
            >
              Work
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

      {/* Hero Title + Filter Pills */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-12 md:px-14 md:pt-28 md:pb-16">
        <p
          data-cert-rise
          className="text-[11px] uppercase tracking-[0.2em] text-[#1C1D20]/45 font-medium mb-6"
        >
          Licenses &amp; Certifications
        </p>
        <h1
          data-cert-rise
          className="text-5xl sm:text-7xl md:text-[5.5rem] font-normal tracking-tight leading-[1.06] max-w-4xl mb-14 md:mb-16"
        >
          Verified credentials
          <br />
          &amp; milestones
        </h1>

        <div
          data-cert-rise
          className="flex flex-wrap items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <MagneticButton
              onClick={() => setFilter("all")}
              strength={22}
              strengthText={10}
              fillColor="#455CE9"
              className={`rounded-full px-8 py-4 text-sm md:text-base font-normal transition-colors duration-300 ${
                filter === "all"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              <span className="inline-flex items-start gap-1">
                <span>All</span>
                <sup className="text-[0.65em] opacity-60 font-medium">
                  {CERTIFICATES.length}
                </sup>
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => setFilter("internship")}
              strength={22}
              strengthText={10}
              fillColor="#455CE9"
              className={`rounded-full px-8 py-4 text-sm md:text-base font-normal transition-colors duration-300 ${
                filter === "internship"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              <span className="inline-flex items-start gap-1">
                <span>Internship</span>
                <sup className="text-[0.65em] opacity-60 font-medium">
                  {counts.internship}
                </sup>
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => setFilter("hackathon")}
              strength={22}
              strengthText={10}
              fillColor="#455CE9"
              className={`rounded-full px-8 py-4 text-sm md:text-base font-normal transition-colors duration-300 ${
                filter === "hackathon"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              <span className="inline-flex items-start gap-1">
                <span>Hackathons</span>
                <sup className="text-[0.65em] opacity-60 font-medium">
                  {counts.hackathon}
                </sup>
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => setFilter("bootcamp")}
              strength={22}
              strengthText={10}
              fillColor="#455CE9"
              className={`rounded-full px-8 py-4 text-sm md:text-base font-normal transition-colors duration-300 ${
                filter === "bootcamp"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              <span className="inline-flex items-start gap-1">
                <span>Bootcamp</span>
                <sup className="text-[0.65em] opacity-60 font-medium">
                  {counts.bootcamp}
                </sup>
              </span>
            </MagneticButton>
          </div>

          <MagneticButton
            href="https://www.linkedin.com/in/sajit-thakur-46a229385/"
            target="_blank"
            rel="noreferrer"
            strength={22}
            strengthText={10}
            fillColor="#455CE9"
            className="rounded-full border border-[#1C1D20]/20 px-7 py-4 text-sm md:text-base font-normal text-[#1C1D20] hover:border-transparent hover:text-white"
          >
            <span>LinkedIn Profile</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>

      {/* Certificates Showcase Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-14 md:pb-32">
        <div
          ref={gridRef}
          onMouseLeave={() => setCursorActive(false)}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16"
        >
          {filteredCerts.map((cert, idx) => (
            <CertificateCard
              key={cert.id}
              cert={cert}
              index={idx}
              onSelect={setSelectedCert}
              onCursorChange={setCursorActive}
            />
          ))}
        </div>
      </section>

      {/* Floating Circular "View" Cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed z-[80] hidden md:block h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#455CE9] scale-0"
      />
      <div
        ref={cursorLabelRef}
        className="pointer-events-none fixed z-[81] hidden md:flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-sm font-normal text-white scale-0"
      >
        View
      </div>

      {/* Fullscreen Lightbox Modal with Prev/Next Navigation */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#1C1D20]/90 backdrop-blur-md p-4 sm:p-8 md:p-12 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white text-[#1C1D20] rounded-sm shadow-2xl overflow-hidden my-auto"
          >
            {/* Top Bar inside Modal */}
            <div className="flex items-center justify-between px-6 py-5 md:px-10 border-b border-black/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 font-medium">
                  {selectedCert.categoryLabel} · {selectedCert.issuer}
                </p>
                <h3 className="text-xl md:text-2xl font-normal tracking-tight mt-0.5">
                  {selectedCert.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {filteredCerts.length > 1 && (
                  <>
                    <MagneticButton
                      onClick={() =>
                        setSelectedCert(
                          filteredCerts[
                            (selectedIndex - 1 + filteredCerts.length) %
                              filteredCerts.length
                          ]
                        )
                      }
                      strength={16}
                      strengthText={6}
                      fillColor="#455CE9"
                      className="h-10 w-10 rounded-full border border-[#1C1D20]/15 text-[#1C1D20] hover:border-transparent hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </MagneticButton>
                    <MagneticButton
                      onClick={() =>
                        setSelectedCert(
                          filteredCerts[(selectedIndex + 1) % filteredCerts.length]
                        )
                      }
                      strength={16}
                      strengthText={6}
                      fillColor="#455CE9"
                      className="h-10 w-10 rounded-full border border-[#1C1D20]/15 text-[#1C1D20] hover:border-transparent hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </MagneticButton>
                  </>
                )}

                <MagneticButton
                  onClick={() => setSelectedCert(null)}
                  strength={20}
                  strengthText={8}
                  fillColor="#455CE9"
                  className="h-10 w-10 shrink-0 rounded-full border border-[#1C1D20]/15 text-[#1C1D20] hover:border-transparent hover:text-white"
                >
                  <X className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Certificate Full Image */}
            <div
              className="w-full p-6 sm:p-10 md:p-12 flex items-center justify-center"
              style={{ backgroundColor: selectedCert.bgTint }}
            >
              <div className="rounded-[3px] bg-white p-2 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.3)] ring-1 ring-black/[0.06]">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[55vh] w-auto object-contain rounded-[2px] block"
                />
              </div>
            </div>

            {/* Bottom Details */}
            <div className="px-6 py-6 md:px-10 md:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="text-sm md:text-base text-[#1C1D20]/75 leading-relaxed max-w-2xl">
                {selectedCert.description}
              </p>

              <div className="shrink-0 text-left sm:text-right text-xs text-[#1C1D20]/55 space-y-1.5">
                <p className="uppercase tracking-[0.15em] font-medium text-[#1C1D20]">
                  {selectedCert.date}
                </p>
                {selectedCert.credentialId && (
                  <p>Credential ID: {selectedCert.credentialId}</p>
                )}
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 pt-1 font-medium text-[#455CE9] hover:text-[#334BD3] transition-colors"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Curved Dark Footer */}
      <FooterSection />
    </main>
  );
}
