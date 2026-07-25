"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import ProductCard from "@/components/ProductCard";

/**
 * Horizontal, snap-scrolling product carousel with pointer-drag and desktop
 * arrows. Responsive visible count: ~1.5 (mobile) → 3 (tablet) → 4 (desktop).
 */
export default function ProductCarousel({ products = [] }) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const drag = useRef({ down: false, startX: 0, scroll: 0, moved: false });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCards = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // pointer drag to scroll (desktop mouse); native touch scroll handles mobile
  const onPointerDown = (e) => {
    const el = trackRef.current;
    if (!el || e.pointerType === "touch") return;
    drag.current = { down: true, startX: e.clientX, scroll: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const el = trackRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.scroll - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
  };

  if (!products.length) return null;

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(e) => {
          // swallow the click that ends a drag so it doesn't follow the link
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 md:gap-5"
        style={{ touchAction: "pan-y" }}
      >
        {products.map((p) => (
          <div
            key={p.slug}
            data-card
            className="w-[68%] flex-none snap-start sm:w-[42%] md:w-[31%] lg:w-[23.5%]"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      {/* desktop arrows */}
      <button
        aria-label="Previous"
        onClick={() => scrollByCards(-1)}
        disabled={!canPrev}
        className={`absolute -left-4 top-[38%] hidden h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white/95 text-ink shadow-md backdrop-blur transition hover:bg-ink hover:text-white md:flex ${
          canPrev ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        aria-label="Next"
        onClick={() => scrollByCards(1)}
        disabled={!canNext}
        className={`absolute -right-4 top-[38%] hidden h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white/95 text-ink shadow-md backdrop-blur transition hover:bg-ink hover:text-white md:flex ${
          canNext ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}
