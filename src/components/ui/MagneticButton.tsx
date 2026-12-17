"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import Magnetic from "@/components/ui/Magnetic";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  className?: string;
  strength?: number;
  strengthText?: number;
  fillColor?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  target,
  rel,
  className = "",
  strength = 45,
  strengthText = 22,
  fillColor = "#455CE9",
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const fill = fillRef.current;
    if (!btn || !fill) return;

    const onEnter = () => {
      gsap.killTweensOf(fill);
      gsap.fromTo(
        fill,
        { y: "76%" },
        { y: "0%", duration: 0.55, ease: "power2.inOut" }
      );
    };

    const onLeave = () => {
      gsap.killTweensOf(fill);
      gsap.to(fill, {
        y: "-76%",
        duration: 0.55,
        ease: "power2.inOut",
      });
    };

    btn.addEventListener("mouseenter", onEnter);
    btn.addEventListener("mouseleave", onLeave);
    return () => {
      btn.removeEventListener("mouseenter", onEnter);
      btn.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const content = (
    <>
      <span
        ref={fillRef}
        className="btn-fill"
        style={{ backgroundColor: fillColor }}
      />
      <span data-magnetic-text className="btn-text inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  return (
    <Magnetic strength={strength} strengthText={strengthText}>
      {href ? (
        <a
          ref={btnRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          className={`btn-magnetic ${className}`}
        >
          {content}
        </a>
      ) : (
        <button
          ref={btnRef as React.RefObject<HTMLButtonElement>}
          type="button"
          onClick={onClick}
          className={`btn-magnetic ${className}`}
        >
          {content}
        </button>
      )}
    </Magnetic>
  );
}
