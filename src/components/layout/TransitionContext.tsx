"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

interface TransitionContextValue {
  navigateWithTransition: (href: string, label: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithTransition: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [label, setLabel] = useState("Home");
  const [active, setActive] = useState(false);
  const isTransitioning = useRef(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const topCurveRef = useRef<HTMLDivElement>(null);
  const bottomCurveRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const navigateWithTransition = useCallback(
    (href: string, nextLabel: string) => {
      if (isTransitioning.current) return;
      isTransitioning.current = true;
      setLabel(nextLabel);
      setActive(true);

      requestAnimationFrame(() => {
        const curtain = curtainRef.current;
        const topCurve = topCurveRef.current;
        const bottomCurve = bottomCurveRef.current;
        const text = labelRef.current;
        if (!curtain || !topCurve || !bottomCurve || !text) {
          router.push(href);
          isTransitioning.current = false;
          setActive(false);
          return;
        }

        const tl = gsap.timeline();

        // Curtain enters from bottom with convex curved top edge
        tl.set(curtain, { yPercent: 100 })
          .set(topCurve, { height: "12vh" })
          .set(bottomCurve, { height: "12vh" })
          .set(text, { opacity: 0, y: 24 })
          .to(curtain, {
            yPercent: 0,
            duration: 0.6,
            ease: "power4.inOut",
          })
          .to(
            topCurve,
            {
              height: 0,
              duration: 0.55,
              ease: "power4.inOut",
            },
            0.05
          )
          .to(
            text,
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              ease: "power3.out",
            },
            0.25
          )
          .add(() => {
            router.push(href);
            window.scrollTo(0, 0);
          })
          .to({}, { duration: 0.32 })
          // Curtain exits upward with curved bottom edge
          .to(text, {
            opacity: 0,
            y: -24,
            duration: 0.25,
            ease: "power2.in",
          })
          .to(
            curtain,
            {
              yPercent: -100,
              duration: 0.65,
              ease: "power4.inOut",
            },
            "-=0.1"
          )
          .to(
            bottomCurve,
            {
              height: 0,
              duration: 0.6,
              ease: "power4.inOut",
            },
            "<"
          )
          .add(() => {
            isTransitioning.current = false;
            setActive(false);
          });
      });
    },
    [router]
  );

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}

      {/* Curved Route Transition Curtain */}
      <div
        ref={curtainRef}
        className={`fixed inset-0 z-[120] flex items-center justify-center bg-[#141517] text-white select-none ${
          active ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
      >
        {/* Top Convex Curve (on entry) */}
        <div
          ref={topCurveRef}
          className="rounded-div-wrap absolute bottom-full left-0 w-full"
          style={{ height: "12vh" }}
        >
          <div className="rounded-div bg-[#141517]" style={{ top: "0%" }} />
        </div>

        {/* Centered Bullet + Page Title */}
        <div
          ref={labelRef}
          className="flex items-center gap-4 text-4xl md:text-6xl font-normal tracking-tight"
        >
          <span className="h-3 w-3 rounded-full bg-white" />
          <span>{label}</span>
        </div>

        {/* Bottom Convex Curve (on exit) */}
        <div
          ref={bottomCurveRef}
          className="rounded-div-wrap absolute top-full left-0 w-full"
          style={{ height: "12vh" }}
        >
          <div className="rounded-div bg-[#141517]" style={{ top: "-650%" }} />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
