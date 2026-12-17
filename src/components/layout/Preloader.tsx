"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const GREETINGS = [
  "Hello",
  "नमस्ते",
  "Bonjour",
  "Hola",
  "Olá",
  "Guten tag",
  "Hallo",
];

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    if (wordRef.current) {
      gsap.fromTo(
        wordRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power4.out" }
      );
    }

    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= GREETINGS.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 155);

    const exitTimer = setTimeout(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setDone(true);
          onComplete?.();
        },
      });

      if (containerRef.current && curveRef.current) {
        tl.to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
          },
          0
        ).to(
          curveRef.current,
          {
            height: 0,
            duration: 0.8,
            ease: "power4.inOut",
          },
          0
        );
      }
    }, GREETINGS.length * 155 + 280);

    return () => {
      clearInterval(interval);
      clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#141517] text-white cursor-wait select-none"
    >
      <div ref={wordRef} className="flex items-center gap-3.5 text-3xl md:text-5xl font-normal tracking-tight">
        <span className="h-2.5 w-2.5 rounded-full bg-white" />
        <span>{GREETINGS[index]}</span>
      </div>

      {/* Convex curved bottom edge matching Dennis Snellenberg */}
      <div
        ref={curveRef}
        className="rounded-div-wrap absolute top-full left-0 w-full"
        style={{ height: "10vh" }}
      >
        <div
          className="rounded-div bg-[#141517]"
          style={{ top: "-650%" }}
        />
      </div>
    </div>
  );
}
