"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { DEPLOYED_PROJECTS } from "@/data/projects";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import MagneticButton from "@/components/ui/MagneticButton";
import FooterSection from "@/components/layout/FooterSection";

type FilterType = "all" | "ai" | "dev";
type ViewMode = "list" | "grid";

export default function WorkPage() {
  const { navigateWithTransition } = usePageTransition();
  const [filter, setFilter] = useState<FilterType>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [modalState, setModalState] = useState<{ active: boolean; index: number }>({
    active: false,
    index: 0,
  });
  const [gridCursorActive, setGridCursorActive] = useState(false);

  const pageRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLDivElement>(null);
  const lastMouseRef = useRef({ x: -9999, y: -9999 });

  const aiCount = useMemo(
    () => DEPLOYED_PROJECTS.filter((p) => p.filterTags.includes("ai")).length,
    []
  );
  const devCount = useMemo(
    () => DEPLOYED_PROJECTS.filter((p) => p.filterTags.includes("dev")).length,
    []
  );

  const filteredProjects = useMemo(() => {
    if (filter === "all") return DEPLOYED_PROJECTS;
    return DEPLOYED_PROJECTS.filter((p) => p.filterTags.includes(filter));
  }, [filter]);

  // Initial hero entrance animation
  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-work-rise]",
        { y: 45, opacity: 0 },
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

  // Re-animate rows/cards when filter or viewMode changes
  useEffect(() => {
    if (!contentRef.current) return;
    const items = contentRef.current.querySelectorAll("[data-work-item]");
    gsap.fromTo(
      items,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.05,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, [filter, viewMode]);

  // Smooth GSAP floating modal + View cursor tracking
  useEffect(() => {
    const modal = modalRef.current;
    const cursor = cursorRef.current;
    const cursorLabel = cursorLabelRef.current;
    if (!modal || !cursor || !cursorLabel) return;

    gsap.set([modal, cursor, cursorLabel], {
      xPercent: -50,
      yPercent: -50,
      scale: 0,
    });

    const xMoveModal = gsap.quickTo(modal, "left", { duration: 0.8, ease: "power3" });
    const yMoveModal = gsap.quickTo(modal, "top", { duration: 0.8, ease: "power3" });
    const xMoveCursor = gsap.quickTo(cursor, "left", { duration: 0.22, ease: "power3" });
    const yMoveCursor = gsap.quickTo(cursor, "top", { duration: 0.22, ease: "power3" });
    const xMoveLabel = gsap.quickTo(cursorLabel, "left", { duration: 0.18, ease: "power3" });
    const yMoveLabel = gsap.quickTo(cursorLabel, "top", { duration: 0.18, ease: "power3" });

    const syncHoverAtPoint = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y);
      const listRow = el?.closest("[data-list-index]") as HTMLElement | null;
      const gridCard = el?.closest("[data-grid-card]") as HTMLElement | null;

      if (listRow) {
        const idx = Number(listRow.getAttribute("data-list-index"));
        setModalState((prev) =>
          prev.active && prev.index === idx ? prev : { active: true, index: idx }
        );
        setGridCursorActive(false);
      } else if (gridCard) {
        setModalState((prev) => (prev.active ? { ...prev, active: false } : prev));
        setGridCursorActive(true);
      } else {
        setModalState((prev) => (prev.active ? { ...prev, active: false } : prev));
        setGridCursorActive(false);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      lastMouseRef.current = { x: clientX, y: clientY };
      xMoveModal(clientX);
      yMoveModal(clientY);
      xMoveCursor(clientX);
      yMoveCursor(clientY);
      xMoveLabel(clientX);
      yMoveLabel(clientY);
      syncHoverAtPoint(clientX, clientY);
    };

    const onScroll = () => {
      const { x, y } = lastMouseRef.current;
      if (x < 0 || y < 0) return;
      syncHoverAtPoint(x, y);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Modal scale (only active in List view)
  useEffect(() => {
    if (!modalRef.current) return;
    const showModal = viewMode === "list" && modalState.active;
    gsap.to(modalRef.current, {
      scale: showModal ? 1 : 0,
      duration: showModal ? 0.42 : 0.32,
      ease: showModal ? "power3.out" : "power3.in",
      overwrite: "auto",
    });
  }, [modalState.active, viewMode]);

  // View cursor scale (active in BOTH List & Grid view)
  useEffect(() => {
    if (!cursorRef.current || !cursorLabelRef.current) return;
    const showCursor =
      (viewMode === "list" && modalState.active) ||
      (viewMode === "grid" && gridCursorActive);
    gsap.to([cursorRef.current, cursorLabelRef.current], {
      scale: showCursor ? 1 : 0,
      duration: showCursor ? 0.38 : 0.28,
      ease: showCursor ? "power3.out" : "power3.in",
      overwrite: "auto",
    });
  }, [modalState.active, gridCursorActive, viewMode]);

  // Vertical slide inside modal
  useEffect(() => {
    if (!sliderRef.current) return;
    gsap.to(sliderRef.current, {
      yPercent: modalState.index * -100,
      duration: 0.55,
      ease: "power2.inOut",
      overwrite: "auto",
    });
  }, [modalState.index]);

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
            <span className="relative inline-block cursor-default">
              <span>Work</span>
              <span className="absolute left-1/2 -bottom-2.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1C1D20]" />
            </span>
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

      {/* Hero Title + Filter Pills + List/Grid Toggle */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-12 md:px-14 md:pt-28 md:pb-16">
        <h1
          data-work-rise
          className="text-5xl sm:text-7xl md:text-[5.5rem] font-normal tracking-tight leading-[1.06] max-w-4xl mb-14 md:mb-20"
        >
          Creating next level
          <br />
          digital &amp; AI products
        </h1>

        <div
          data-work-rise
          className="flex flex-wrap items-center justify-between gap-6"
        >
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <MagneticButton
              onClick={() => {
                setModalState({ active: false, index: 0 });
                setFilter("all");
              }}
              strength={22}
              strengthText={10}
              fillColor="#455CE9"
              className={`rounded-full px-8 py-4 text-sm md:text-base font-normal transition-colors duration-300 ${
                filter === "all"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              All
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                setModalState({ active: false, index: 0 });
                setFilter("ai");
              }}
              strength={22}
              strengthText={10}
              fillColor="#455CE9"
              className={`rounded-full px-8 py-4 text-sm md:text-base font-normal transition-colors duration-300 ${
                filter === "ai"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              <span className="inline-flex items-start gap-1">
                <span>AI &amp; Product</span>
                <sup className="text-[0.65em] opacity-60 font-medium">{aiCount}</sup>
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                setModalState({ active: false, index: 0 });
                setFilter("dev");
              }}
              strength={22}
              strengthText={10}
              fillColor="#455CE9"
              className={`rounded-full px-8 py-4 text-sm md:text-base font-normal transition-colors duration-300 ${
                filter === "dev"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              <span className="inline-flex items-start gap-1">
                <span>Development</span>
                <sup className="text-[0.65em] opacity-60 font-medium">{devCount}</sup>
              </span>
            </MagneticButton>
          </div>

          {/* List / Grid Circular View Mode Toggles (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            <MagneticButton
              onClick={() => {
                setGridCursorActive(false);
                setViewMode("list");
              }}
              strength={25}
              strengthText={12}
              fillColor="#455CE9"
              className={`h-16 w-16 rounded-full transition-colors duration-300 ${
                viewMode === "list"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-label="List view">
                <line x1="0" y1="2" x2="20" y2="2" stroke="currentColor" strokeWidth="1.5" />
                <line x1="0" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="1.5" />
                <line x1="0" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1.5" />
                <line x1="0" y1="14" x2="20" y2="14" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                setModalState({ active: false, index: 0 });
                setViewMode("grid");
              }}
              strength={25}
              strengthText={12}
              fillColor="#455CE9"
              className={`h-16 w-16 rounded-full transition-colors duration-300 ${
                viewMode === "grid"
                  ? "bg-[#1C1D20] text-white border border-transparent"
                  : "bg-transparent text-[#1C1D20] border border-[#1C1D20]/20 hover:border-transparent hover:text-white"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-label="Grid view">
                <rect x="0.75" y="0.75" width="6.5" height="6.5" stroke="currentColor" strokeWidth="1.5" />
                <rect x="10.75" y="0.75" width="6.5" height="6.5" stroke="currentColor" strokeWidth="1.5" />
                <rect x="0.75" y="10.75" width="6.5" height="6.5" stroke="currentColor" strokeWidth="1.5" />
                <rect x="10.75" y="10.75" width="6.5" height="6.5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Projects Container */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-14 md:pb-28">
        <div ref={contentRef}>
          {viewMode === "list" ? (
            <>
              {/* Desktop 4-Column Table View (matches Dennis Snellenberg /work) */}
              <div
                className="hidden lg:block"
                onMouseLeave={() => setModalState((prev) => ({ ...prev, active: false }))}
              >
                <div className="grid grid-cols-12 px-6 pb-5 text-[11px] uppercase tracking-[0.18em] text-[#1C1D20]/45 font-medium">
                  <span className="col-span-5">Project</span>
                  <span className="col-span-2">Location</span>
                  <span className="col-span-4">Services</span>
                  <span className="col-span-1 text-right">Year</span>
                </div>

                {filteredProjects.map((project, idx) => (
                  <div key={project.id} data-work-item>
                    <div className="stripe" />
                    <a
                      href={`/work/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setModalState((prev) => ({ ...prev, active: false }));
                        navigateWithTransition(`/work/${project.slug}`, project.title);
                      }}
                      data-list-index={idx}
                      onMouseEnter={() => setModalState({ active: true, index: idx })}
                      className="group grid grid-cols-12 items-center py-12 px-6 transition-opacity duration-300 hover:opacity-35 cursor-pointer"
                    >
                      <h2 className="col-span-5 text-4xl xl:text-[3.5rem] font-normal tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-3">
                        {project.title}
                      </h2>
                      <span className="col-span-2 text-base text-[#1C1D20]/80">
                        {project.location}
                      </span>
                      <span className="col-span-4 text-base text-[#1C1D20]/80">
                        {project.category}
                      </span>
                      <span className="col-span-1 text-right text-base text-[#1C1D20]/80 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-x-2">
                        {project.year}
                      </span>
                    </a>
                  </div>
                ))}
                <div className="stripe" />
              </div>

              {/* Mobile Fallback Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:hidden">
                {filteredProjects.map((project) => (
                  <a
                    key={project.id}
                    data-work-item
                    href={`/work/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateWithTransition(`/work/${project.slug}`, project.title);
                    }}
                    className="group block"
                  >
                    <div
                      className="aspect-square w-full p-6 flex items-center justify-center mb-5"
                      style={{ backgroundColor: project.modalBg }}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.category} web project by Sajit Thakur`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto rounded-[2px] shadow-lg object-cover"
                      />
                    </div>
                    <h3 className="text-3xl font-normal tracking-tight">{project.title}</h3>
                    <div className="stripe my-3" />
                    <div className="flex items-center justify-between text-xs text-[#1C1D20]/65">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                  </a>
                ))}
              </div>
            </>
          ) : (
            /* Desktop 2-Column Visual Grid View */
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16"
              onMouseLeave={() => setGridCursorActive(false)}
            >
              {filteredProjects.map((project) => (
                <a
                  key={project.id}
                  data-work-item
                  data-grid-card
                  href={`/work/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setGridCursorActive(false);
                    navigateWithTransition(`/work/${project.slug}`, project.title);
                  }}
                  onMouseEnter={() => setGridCursorActive(true)}
                  className="group block cursor-pointer"
                >
                  <div
                    className="aspect-[4/3.6] w-full p-10 md:p-12 flex items-center justify-center mb-6 overflow-hidden"
                    style={{ backgroundColor: project.modalBg }}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.category} interface by Sajit Thakur`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded-[2px] shadow-xl object-cover transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-normal tracking-tight">
                    {project.title}
                  </h2>
                  <div className="stripe my-4" />
                  <div className="flex items-center justify-between text-sm text-[#1C1D20]/70">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Curved Footer */}
      <FooterSection />

      {/* Floating 1:1 Square Preview Modal (List View) */}
      <div
        ref={modalRef}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block h-[25rem] w-[25rem] overflow-hidden shadow-2xl will-change-transform"
      >
        <div ref={sliderRef} className="h-full w-full will-change-transform">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex h-full w-full items-center justify-center p-8"
              style={{ backgroundColor: project.modalBg }}
            >
              <div className="w-full overflow-hidden rounded-[2px] shadow-xl bg-white">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Royal Blue "View" Cursor Circle */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:flex h-20 w-20 items-center justify-center rounded-full bg-[#455CE9] shadow-xl will-change-transform"
      />
      <div
        ref={cursorLabelRef}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:flex h-20 w-20 items-center justify-center text-sm font-normal text-white will-change-transform"
      >
        View
      </div>
    </main>
  );
}
