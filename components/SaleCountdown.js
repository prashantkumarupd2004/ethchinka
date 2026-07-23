"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function SaleCountdown({ products }) {
  // countdown to 3 days from first client render (avoids SSR mismatch)
  const [end, setEnd] = useState(null);
  const [now, setNow] = useState(null);

  useEffect(() => {
    const target = Date.now() + 3 * 24 * 60 * 60 * 1000;
    setEnd(target);
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = end && now ? Math.max(0, end - now) : 0;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  const units = [
    { label: "Days", v: days },
    { label: "Hrs", v: hours },
    { label: "Min", v: mins },
    { label: "Sec", v: secs },
  ];

  return (
    <section className="border-t border-ink/10 bg-cream py-24">
      <div className="wrap">
        <div className="mb-14 flex flex-col items-center gap-5 text-center">
          <p className="eyebrow">Ends soon</p>
          <h2 className="section-title">Leaving Soon</h2>
          <p className="text-sm tracking-wide text-mocha">
            Enjoy an <span className="text-terracotta">extra 30% off</span> — automatically applied at checkout.
          </p>
          <div className="mt-2 flex items-stretch gap-3 sm:gap-4">
            {units.map((u) => (
              <div
                key={u.label}
                className="flex w-16 flex-col items-center border border-ink/15 bg-white py-4 sm:w-20"
              >
                <span className="font-serif text-3xl tabular-nums text-ink sm:text-4xl">
                  {end ? pad(u.v) : "--"}
                </span>
                <span className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-mocha">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-4 md:gap-x-5">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
