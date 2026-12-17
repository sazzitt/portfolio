"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { DEPLOYED_PROJECTS } from "@/data/projects";
import { usePageTransition } from "@/components/layout/TransitionContext";
import MagneticButton from "@/components/ui/MagneticButton";

export default function WorkSection() {
  const { navigateWithTransition } = usePageTransition();
  const [modalState, setModalState] = useState<{ active: boolean; index: number }>({
    active: false,
    index: 0,
  });

  const modalRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLDivElement>(null);
  const lastMouseRef = useRef({ x: -9999, y: -9999 });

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

    const xMoveModal = gsap.quickTo(modal, "left", {
      duration: 0.8,
      ease: "power3",
    });
    const yMoveModal = gsap.quickTo(modal, "top", {
      duration: 0.8,
      ease: "power3",
    });

    const xMoveCursor = gsap.quickTo(cursor, "left", {
      duration: 0.22,
      ease: "power3",
    });
    const yMoveCursor = gsap.quickTo(cursor, "top", {
      duration: 0.22,
      ease: "power3",
    });

    const xMoveLabel = gsap.quickTo(cursorLabel, "left", {
      duration: 0.18,
      ease: "power3",
    });
    const yMoveLabel = gsap.quickTo(cursorLabel, "top", {
      duration: 0.18,
      ease: "power3",
    });

    const syncHoverAtPoint = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y);
      const row = el?.closest("[data-work-index]") as HTMLElement | null;
      if (row) {
        const idx = Number(row.getAttribute("data-work-index"));
        setModalState((prev) =>
          prev.active && prev.index === idx ? prev : { active: true, index: idx }
        );
      } else {
        setModalState((prev) => (prev.active ? { ...prev, active: false } : prev));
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

  // Pure GSAP scale & slide transitions (no CSS/React transform conflict)
  useEffect(() => {
    const modal = modalRef.current;
    const cursor = cursorRef.current;
    const cursorLabel = cursorLabelRef.current;
    if (!modal || !cursor || !cursorLabel) return;

    gsap.to([modal, cursor, cursorLabel], {
      scale: modalState.active ? 1 : 0,
      duration: modalState.active ? 0.42 : 0.32,
      ease: modalState.active ? "power3.out" : "power3.in",
      overwrite: "auto",
    });
  }, [modalState.active]);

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
    <section
      id="work"
      className="relative bg-white text-[#1C1D20] px-6 pb-20 md:px-24 md:pb-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#1C1D20]/50 font-medium mb-8">
          Recent Work
        </h2>

        {/* Desktop Interactive List */}
        <div
          className="hidden lg:block"
          onMouseLeave={() => setModalState((prev) => ({ ...prev, active: false }))}
        >
          {DEPLOYED_PROJECTS.map((project, idx) => (
            <div key={project.id}>
              <div className="stripe" />
              <a
                href={`/work/${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  setModalState((prev) => ({ ...prev, active: false }));
                  navigateWithTransition(`/work/${project.slug}`, project.title);
                }}
                data-work-index={idx}
                onMouseEnter={() => setModalState({ active: true, index: idx })}
                className="group flex items-center justify-between py-14 px-8 transition-opacity duration-300 hover:opacity-35 cursor-pointer"
              >
                <h3 className="text-5xl xl:text-[4.25rem] font-normal tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-4">
                  {project.title}
                </h3>
                <p className="text-base text-[#1C1D20]/80 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-x-4">
                  {project.category}
                </p>
              </a>
            </div>
          ))}
          <div className="stripe" />
        </div>

        {/* Tablet & Mobile Card Grid Fallback */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:hidden">
          {DEPLOYED_PROJECTS.map((project) => (
            <a
              key={project.id}
              href={`/work/${project.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition(`/work/${project.slug}`, project.title);
              }}
              className="group block"
            >
              <div
                className="aspect-square w-full p-6 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-[0.98]"
                style={{ backgroundColor: project.modalBg }}
              >
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.category} project by Sajit Thakur`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-sm shadow-lg object-cover"
                />
              </div>
              <h3 className="text-2xl font-normal tracking-tight">{project.title}</h3>
              <div className="stripe my-3" />
              <div className="flex items-center justify-between text-xs text-[#1C1D20]/65">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
            </a>
          ))}
        </div>

        {/* Centered "More work" Magnetic Pill Button with Count */}
        <div className="mt-20 md:mt-24 flex justify-center">
          <MagneticButton
            onClick={() => navigateWithTransition("/work", "Work")}
            strength={30}
            strengthText={15}
            fillColor="#455CE9"
            className="group rounded-full border border-[#1C1D20]/20 px-10 py-5 text-base font-normal text-[#1C1D20] transition-colors duration-300 hover:border-transparent hover:text-white"
          >
            <span className="inline-flex items-start gap-1">
              <span>More work</span>
              <sup className="text-[0.65em] opacity-60 font-medium">
                {DEPLOYED_PROJECTS.length}
              </sup>
            </span>
          </MagneticButton>
        </div>
      </div>

      {/* Floating 1:1 Square Preview Modal (Matches Dennis Snellenberg 25rem scale) */}
      <div
        ref={modalRef}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block h-[25rem] w-[25rem] overflow-hidden shadow-2xl will-change-transform"
      >
        <div ref={sliderRef} className="h-full w-full will-change-transform">
          {DEPLOYED_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="flex h-full w-full items-center justify-center p-8"
              style={{ backgroundColor: project.modalBg }}
            >
              <div className="w-full overflow-hidden rounded-[2px] shadow-xl bg-white">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.category} interface preview`}
                  loading="lazy"
                  decoding="async"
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
    </section>
  );
}
