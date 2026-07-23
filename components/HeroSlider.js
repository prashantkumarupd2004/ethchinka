"use client";

// Minimal vertical campaign slider indicator (● ○ ○ ○).
export default function HeroSlider({ count = 4, active = 0, onSelect }) {
  return (
    <div className="flex flex-col items-center gap-3" role="tablist" aria-label="Campaign slides">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === active}
          aria-label={`Go to slide ${i + 1}`}
          onClick={() => onSelect?.(i)}
          className="grid h-4 w-4 place-items-center"
        >
          <span
            className={`rounded-full transition-all duration-500 ${
              i === active
                ? "h-2.5 w-2.5 bg-charcoal"
                : "h-1.5 w-1.5 bg-charcoal/30 hover:bg-charcoal/60"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
