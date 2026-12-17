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

function FloatingNavInner() {
  const pathname = usePathname();
  const { navigateWithTransition } = usePageTransition();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const hasMounted = useRef(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ensure drawer starts completely off-screen to the right
    if (drawerRef.current) {
      gsap.set(drawerRef.current, { xPercent: 125 });
      setReady(true);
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
    const curve = curveRef.current;
    const links = linksRef.current;
    if (!drawer || !curve) return;

    gsap.killTweensOf([drawer, curve]);

    if (isOpen) {
      document.body.style.overflow = "hidden";
      const tl = gsap.timeline();
      tl.to(
        drawer,
        {
          xPercent: 0,
          duration: 0.78,
          ease: "power3.inOut",
        },
        0
      ).to(
        curve,
        {
          width: "0vw",
          duration: 0.85,
          ease: "power3.inOut",
        },
        0
      );

      if (links) {
        tl.fromTo(
          links.querySelectorAll("[data-drawer-link]"),
          { x: 80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.05,
            ease: "power3.out",
          },
          0.18
        );
      }
    } else {
      document.body.style.overflow = "";
      gsap.to(drawer, {
        xPercent: 125,
        duration: 0.65,
        ease: "power3.inOut",
      });
      gsap.to(curve, {
        width: "6vw",
        duration: 0.65,
        ease: "power3.inOut",
      });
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
          fillColor="#455CE9"
          className={`h-16 w-16 md:h-20 md:w-20 rounded-full border border-white/20 shadow-2xl transition-colors duration-300 ${
            isOpen ? "bg-[#455CE9]" : "bg-[#1C1D20]"
          }`}
        >
          <div className="flex flex-col items-center justify-center gap-1.5 w-7 h-7">
            <span
              className={`block h-[1.5px] w-6 bg-white transition-transform duration-300 ${
                isOpen ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-white transition-transform duration-300 ${
                isOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </div>
        </MagneticButton>
      </div>

      {/* Backdrop Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-[50] bg-black/40 backdrop-blur-[2px] transition-opacity duration-500 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide-out Dark Navigation Drawer */}
      <aside
        ref={drawerRef}
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 z-[55] h-screen w-full sm:w-[480px] md:w-[540px] bg-[#1C1D20] text-white flex flex-col justify-between px-10 py-16 md:px-16 md:py-20 shadow-2xl will-change-transform ${
          ready ? "visible" : "invisible"
        } ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Curved Left Edge */}
        <div
          ref={curveRef}
          className="pointer-events-none absolute top-0 -left-[5.9vw] h-full overflow-hidden"
          style={{ width: "6vw" }}
        >
          <div className="h-[150%] w-[200%] -top-[25%] relative rounded-[50%] bg-[#1C1D20]" />
        </div>

        {/* Navigation Links */}
        <div className="mt-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/45 mb-5">
            Navigation
          </p>
          <div className="h-[1px] w-full bg-white/20 mb-8" />

          <div ref={linksRef} className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.label === "Home"
                  ? pathname === "/"
                  : link.label === "Work"
                  ? pathname.startsWith("/work")
                  : link.label === "About"
                  ? pathname === "/about"
                  : link.label === "Contact"
                  ? pathname === "/contact"
                  : false;

              return (
                <div key={link.label} data-drawer-link>
                  <Magnetic strength={24} strengthText={12}>
                    <a
                      href={link.href}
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
                      className="group flex items-center gap-4 text-4xl md:text-5xl font-normal tracking-tight py-1.5 text-white transition-colors hover:text-white/75"
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full bg-white transition-transform duration-300 ${
                          isActive
                            ? "scale-100"
                            : "scale-0 group-hover:scale-100"
                        }`}
                      />
                      <span>{link.label}</span>
                    </a>
                  </Magnetic>
                </div>
              );
            })}
          </div>
        </div>

        {/* Drawer Socials */}
        <div>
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
