"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      setCursorText(cursorTarget?.getAttribute("data-cursor") ?? null);
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:flex items-center justify-center rounded-full transition-all duration-200 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        width: cursorText ? "84px" : "14px",
        height: cursorText ? "84px" : "14px",
        backgroundColor: cursorText ? "#455CE9" : "#1C1D20",
        mixBlendMode: cursorText ? "normal" : "difference",
      }}
    >
      {cursorText && (
        <span className="text-xs font-medium tracking-wide text-white">
          {cursorText}
        </span>
      )}
    </div>
  );
}
