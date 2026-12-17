"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownLeft } from "lucide-react";
import { usePageTransition } from "@/components/layout/TransitionContext";
import Magnetic from "@/components/ui/Magnetic";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_SOCIALS = [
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

export default function FooterSection() {
  const { navigateWithTransition } = usePageTransition();
  const wrapRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<HTMLDivElement>(null);
  const footerInnerRef = useRef<HTMLElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("en-IN", {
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
      if (curveRef.current && wrapRef.current) {
        gsap.fromTo(
          curveRef.current,
          { height: "12vh" },
          {
            height: 0,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      if (footerInnerRef.current && wrapRef.current) {
        gsap.fromTo(
          footerInnerRef.current,
          { y: -260 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      if (arrowRef.current && wrapRef.current) {
        gsap.fromTo(
          arrowRef.current,
          { rotation: 0 },
          {
            rotation: 20,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      if (ctaRef.current && wrapRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { x: -100 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="relative bg-[#1C1D20] overflow-hidden">
      {/* Convex White Curved Edge overlapping top of dark footer */}
      <div
        ref={curveRef}
        className="rounded-div-wrap relative z-20 -mb-px bg-transparent"
        style={{ height: "12vh" }}
      >
        <div className="rounded-div bg-white" style={{ bottom: "0%" }} />
      </div>

      {/* Dark Footer */}
      <footer
        id="contact"
        ref={footerInnerRef}
        className="theme-dark relative z-10 bg-[#1C1D20] text-white px-6 pt-20 pb-10 md:px-24 md:pt-32 will-change-transform"
      >
        <div className="mx-auto max-w-6xl">
          {/* Headline Row with Inline Circular Headshot */}
          <div className="flex items-end justify-between pb-16 md:pb-20">
            <h2 className="text-5xl sm:text-6xl md:text-[5.5rem] font-normal tracking-tight leading-[1.02]">
              <span className="inline-flex items-center gap-4 md:gap-6">
                <span className="inline-block h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 rounded-full overflow-hidden border border-white/15 shrink-0">
                  <img
                    src="/images/hero-portrait.jpg"
                    alt="Thakur Sajit Sanjay"
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <span>Let&apos;s work</span>
              </span>
              <br />
              <span>together</span>
            </h2>

            <ArrowDownLeft
              ref={arrowRef}
              className="h-7 w-7 md:h-9 md:w-9 text-white stroke-[1.35] mb-2"
            />
          </div>

          {/* Hairline Divider Straddled by Circular Magnetic "Get in touch" */}
          <div className="relative mb-16 md:mb-20">
            <div className="stripe" />
            <div
              ref={ctaRef}
              className="absolute right-6 md:right-20 top-0 -translate-y-1/2 will-change-transform"
            >
              <MagneticButton
                onClick={() => navigateWithTransition("/contact", "Contact")}
                strength={65}
                strengthText={30}
                fillColor="#334BD3"
                className="h-36 w-36 md:h-44 md:w-44 rounded-full bg-[#455CE9] text-sm md:text-base font-normal text-white shadow-2xl"
              >
                Get in touch
              </MagneticButton>
            </div>
          </div>

          {/* Email & Phone Contact Pills */}
          <div className="flex flex-wrap gap-4 pb-20 md:pb-28 pt-6">
            <MagneticButton
              href="mailto:thakursajit482@gmail.com"
              strength={25}
              strengthText={12}
              fillColor="#455CE9"
              className="rounded-full border border-white/25 px-7 py-4 text-sm md:text-base font-normal text-white hover:border-transparent"
            >
              thakursajit482@gmail.com
            </MagneticButton>

            <MagneticButton
              href="tel:+919372537903"
              strength={25}
              strengthText={12}
              fillColor="#455CE9"
              className="rounded-full border border-white/25 px-7 py-4 text-sm md:text-base font-normal text-white hover:border-transparent"
            >
              +91 9372537903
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
                Socials
              </span>
              <div className="flex flex-wrap items-center gap-6">
                {FOOTER_SOCIALS.map((social) => (
                  <Magnetic key={social.label} strength={18} strengthText={10}>
                    {social.internal ? (
                      <button
                        type="button"
                        onClick={() =>
                          navigateWithTransition(social.href, social.label)
                        }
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
          </div>
        </div>
      </footer>
    </div>
  );
}
