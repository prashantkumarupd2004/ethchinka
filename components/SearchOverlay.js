"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { products, inr } from "@/data/products";

const suggestions = ["Kurtis", "Dresses", "Co-ord Sets", "Maxi", "New In"];

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState("");

  useEffect(() => {
    if (open) {
      setQ("");
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.subcategory.toLowerCase().includes(term) ||
          p.tags.some((t) => t.includes(term))
      )
      .slice(0, 6);
  }, [q]);

  return (
    <div
      className={`fixed inset-0 z-[60] transition ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className={`absolute inset-x-0 top-0 bg-cream transition-transform duration-300 ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="wrap py-8">
          <div className="flex items-center gap-4 border-b border-ink/20 pb-4">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-mocha" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              autoFocus={open}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search for kurtis, dresses, sets…"
              className="flex-1 bg-transparent text-lg tracking-wide text-ink outline-none placeholder:text-mocha/60"
            />
            <button onClick={onClose} className="text-xs uppercase tracking-[0.2em] text-mocha">
              Close
            </button>
          </div>

          {/* suggestions */}
          {!q && (
            <div className="mt-6">
              <p className="eyebrow mb-3">Popular searches</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQ(s)}
                    className="border border-ink/20 px-4 py-2 text-xs uppercase tracking-[0.15em] text-mocha hover:border-ink hover:text-ink"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* results */}
          {q && (
            <div className="mt-6 max-h-[60vh] overflow-y-auto">
              {results.length === 0 ? (
                <p className="py-10 text-center text-sm text-mocha">
                  No matches for “{q}”. Try another search.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
                  {results.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/product/${p.slug}`}
                      onClick={onClose}
                      className="group"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                        <Image
                          src={p.images[0]}
                          alt={p.name}
                          fill
                          sizes="16vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-2 line-clamp-1 text-xs text-ink">{p.name}</p>
                      <p className="text-xs text-mocha">{inr(p.price)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
