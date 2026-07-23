"use client";

import { useRef } from "react";

/**
 * Subtle, luxury-appropriate 3D tilt that follows the cursor.
 * Keep `max` small (6–8deg) so it reads as refined depth, not a gimmick.
 */
export default function Tilt3D({
  children,
  className = "",
  innerClassName = "",
  max = 7,
  lift = true,
}) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${px * max}deg) rotateX(${-py * max}deg)${
      lift ? " translateY(-6px)" : ""
    }`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "rotateY(0) rotateX(0) translateY(0)";
  };

  return (
    <div className={`tilt-wrap ${className}`}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className={`tilt-inner ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
