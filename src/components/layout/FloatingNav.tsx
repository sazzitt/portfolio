"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePageTransition } from "@/components/layout/TransitionContext";
import MagneticButton from "@/components/ui/MagneticButton";
import Magnetic from "@/components/ui/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Home", href: "/", path: "/" },
  { label: "Work", href: "/work", path: "/work" },
  { label: "About", href: "/about", path: "/about" },
  { label: "Contact", href: "/contact", path: "/contact" },
];

const SOCIALS = [
  { label: "Certificates", href: "/certificates", internal: true },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sazzitt?hvrq=MXQyNXNkMmFrejNzcQ==",
    internal: false,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sajit-thakur-46a229385/",
    internal: false,
  },
  { label: "GitHub", href: "https://github.com/sazzitt/", internal: false },
];

const CURVE_WIDTH = 140;
const CURVE_APEX_CX = -96; // Bows deeply outward left inside viewBox 0..100
const CURVE_FLAT_CX = 100; // Dead straight flush with drawer left edge

function buildCurvePath(cx: number) {
  return `M 100 0 L 100 100 Q ${cx.toFixed(2)} 50 100 0 Z`;
}

function FloatingNavInner() {
  const pathname = usePathname();
  const { navigateWithTransition } = usePageTransition();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const hasMounted = useRef(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const curveStateRef = useRef({ cx: CURVE_APEX_CX });
  const linksRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);

  const activeLabel =
    pathname === "/"
      ? "Home"
      : pathname.startsWith("/work")
      ? "Work"
      : pathname === "/about"
      ? "About"
      : pathname === "/contact"
      ? "Contact"
      : null;

  useEffect(() => {
    const drawer = drawerRef.current;
    const curvePath = curvePathRef.current;
    if (drawer) {
      gsap.set(drawer, { xPercent: 100, x: CURVE_WIDTH });
      setReady(true);
    }
    if (curvePath) {
      curveStateRef.current.cx = CURVE_APEX_CX;
      curvePath.setAttribute("d", buildCurvePath(CURVE_APEX_CX));
    }

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top -22%",
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      trigger.kill();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const drawer = drawerRef.current;
    const curvePath = curvePathRef.current;
    const links = linksRef.current;
    const socials = socialsRef.current;
    if (!drawer || !curvePath) return;

    gsap.killTweensOf([drawer, curveStateRef.current]);
    if (links) gsap.killTweensOf(links.querySelectorAll("[data-drawer-link]"));
    if (socials) gsap.killTweensOf(socials);

    const updateCurve = () => {
      curvePath.setAttribute("d", buildCurvePath(curveStateRef.current.cx));
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();

      tl.to(
        drawer,
        {
          xPercent: 0,
          x: 0,
          duration: 0.8,
          ease: "power4.inOut",
        },
        0
      ).to(
        curveStateRef.current,
        {
          cx: CURVE_FLAT_CX,
          duration: 0.95,
          ease: "power4.inOut",
          onUpdate: updateCurve,
        },
        0
      );

      if (links) {
        tl.fromTo(
          links.querySelectorAll("[data-drawer-link]"),
          { x: 90, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.055,
            ease: "power3.out",
          },
          0.16
        );
      }

      if (socials) {
        tl.fromTo(
          socials,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          0.3
        );
      }
    } else {
      document.body.style.overflow = "";
      const tl = gsap.timeline();

      tl.to(
        drawer,
        {
          xPercent: 100,
          x: CURVE_WIDTH,
          duration: 0.72,
          ease: "power4.inOut",
        },
        0
      ).to(
        curveStateRef.current,
        {
          cx: CURVE_APEX_CX,
          duration: 0.48,
          ease: "power2.out",
          onUpdate: updateCurve,
        },
        0
      );

      if (links) {
        tl.to(
          links.querySelectorAll("[data-drawer-link]"),
          {
            x: 70,
            opacity: 0,
            duration: 0.35,
            stagger: { each: 0.035, from: "end" },
            ease: "power2.in",
          },
          0
        );
      }

      if (socials) {
        tl.to(
          socials,
          {
            y: 12,
            opacity: 0,
            duration: 0.25,
            ease: "power2.in",
          },
          0
        );
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Floating Circular Hamburger Button */}
      <div
        className={`fixed top-6 right-6 md:top-8 md:right-8 z-[60] transition-transform duration-500 ${
          scrolled || isOpen ? "scale-100" : "scale-0 pointer-events-none"
        }`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.34, 1.5, 0.64, 1)",
        }}
      >
        <MagneticButton
          onClick={() => setIsOpen((prev) => !prev)}
          strength={45}
          strengthText={20}
          fillColor={isOpen ? "#334BD3" : "#455CE9"}
          className={`h-16 w-16 md:h-20 md:w-20 rounded-full border shadow-2xl transition-colors duration-300 ${
            isOpen
              ? "bg-[#455CE9] border-transparent"
              : "bg-[#1C1D20] border-white/20"
          }`}
        >
          <div className="flex flex-col items-center justify-center gap-1.5 w-7 h-7">
            <span
              className={`block h-[1.5px] w-6 bg-white transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                isOpen ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-white transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                isOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </div>
        </MagneticButton>
      </div>

      {/* Backdrop Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-[50] bg-black/35 backdrop-blur-[2px] transition-opacity duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide-out Dark Navigation Drawer with Dynamic Bezier Left Curve */}
      <aside
        ref={drawerRef}
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 z-[55] h-screen w-full sm:w-[480px] md:w-[540px] bg-[#1C1D20] text-white flex flex-col justify-between px-12 py-16 md:px-20 md:py-20 will-change-transform ${
          ready ? "visible" : "invisible"
        } ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        {/* Seamless SVG Quadratic Bezier Curve attached flush to drawer left edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 h-full will-change-transform"
          style={{
            width: `${CURVE_WIDTH}px`,
            left: `-${CURVE_WIDTH - 1}px`,
          }}
        >
          <path
            ref={curvePathRef}
            fill="#1C1D20"
            d={buildCurvePath(CURVE_APEX_CX)}
          />
        </svg>

        {/* Navigation Links */}
        <div className="mt-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/45 mb-5">
            Navigation
          </p>
          <div className="h-[1px] w-full bg-white/20 mb-10" />

          <div
            ref={linksRef}
            onMouseLeave={() => setHoveredLink(null)}
            className="flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => {
              const showDot =
                isOpen && hoveredLink
                  ? hoveredLink === link.label
                  : activeLabel === link.label;

              return (
                <div
                  key={link.label}
                  data-drawer-link
                  className="will-change-transform"
                >
                  <Magnetic strength={24} strengthText={12}>
                    <a
                      href={link.href}
                      onMouseEnter={() => setHoveredLink(link.label)}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        if (pathname === "/" && link.href.startsWith("/#")) {
                          const targetId = link.href.slice(2);
                          document
                            .getElementById(targetId)
                            ?.scrollIntoView({ behavior: "smooth" });
                        } else if (pathname === "/" && link.href === "/") {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        } else {
                          navigateWithTransition(link.href, link.label);
                        }
                      }}
                      className="relative flex items-center text-5xl md:text-[3.75rem] font-normal leading-[1.18] tracking-tight py-1 text-white transition-colors duration-300 hover:text-white/80"
                    >
                      <span
                        className={`absolute -left-7 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                          showDot ? "scale-100" : "scale-0"
                        }`}
                      />
                      <span data-magnetic-text>{link.label}</span>
                    </a>
                  </Magnetic>
                </div>
              );
            })}
          </div>
        </div>

        {/* Drawer Socials */}
        <div ref={socialsRef} className="will-change-transform">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/45 mb-4">
            Socials
          </p>
          <div className="flex flex-wrap gap-6 text-sm">
            {SOCIALS.map((social) => (
              <Magnetic key={social.label} strength={18} strengthText={10}>
                {social.internal ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      navigateWithTransition(social.href, social.label);
                    }}
                    className="nav-link-dot text-white hover:text-white/80 cursor-pointer"
                  >
                    {social.label}
                  </button>
                ) : (
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="nav-link-dot text-white hover:text-white/80"
                  >
                    {social.label}
                  </a>
                )}
              </Magnetic>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

export default function FloatingNav() {
  return (
    <Suspense fallback={null}>
      <FloatingNavInner />
    </Suspense>
  );
}
