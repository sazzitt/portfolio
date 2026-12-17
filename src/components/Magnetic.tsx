"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  strengthText?: number;
  className?: string;
}

export default function Magnetic({
  children,
  strength = 35,
  strengthText = 15,
  className = "",
}: MagneticProps) {
  const magnetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = magnetRef.current;
    if (!el || window.innerWidth <= 768) return;

    const textEl = el.querySelector<HTMLElement>("[data-magnetic-text]");

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(el, {
        x: relX * strength,
        y: relY * strength,
        duration: 0.8,
        ease: "power4.out",
      });

      if (textEl) {
        gsap.to(textEl, {
          x: relX * strengthText,
          y: relY * strengthText,
          duration: 0.8,
          ease: "power4.out",
        });
      }
    };

    const onMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 1.4,
        ease: "elastic.out(1, 0.3)",
      });

      if (textEl) {
        gsap.to(textEl, {
          x: 0,
          y: 0,
          duration: 1.4,
          ease: "elastic.out(1, 0.3)",
        });
      }
    };

    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseleave", onMouseLeave);
    return () => {
      el.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [strength, strengthText]);

  return (
    <div ref={magnetRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
