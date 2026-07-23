"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/components/CartContext";
import { products, inr } from "@/data/products";

const tabs = [
  { key: "restocked", label: "Restocked" },
  { key: "tops", label: "Tops" },
  { key: "bottoms", label: "Bottoms" },
  { key: "dresses", label: "Dresses" },
];

export default function CuratedTabs() {
  const { addItem } = useCart();
  const [active, setActive] = useState("restocked");
  const list = products.filter((p) => p.tags.includes(active)).slice(0, 5);

  return (
    <section className="wrap py-16">
      <div className="rounded-[2rem] bg-[#e9e3db] p-6 md:p-10">
        <h2 className="font-serif text-3xl tracking-tight text-ink md:text-4xl">
          Curated Fits for you
        </h2>

        {/* pill tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`rounded-full px-6 py-2.5 text-[12px] font-medium tracking-wide transition ${
                active === t.key
                  ? "bg-ink text-cream"
                  : "bg-white/70 text-mocha hover:bg-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* image cards */}
        <div
          key={active}
          className="animate-fade-up mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
        >
          {list.map((p) => (
            <div key={p.slug} className="group">
              <Link href={`/product/${p.slug}`}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#ddd5cb]">
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    sizes="20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Link>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <Link href={`/product/${p.slug}`} className="line-clamp-1 text-[12px] font-medium text-ink">
                    {p.name}
                  </Link>
                  <span className="text-[12px] text-mocha">{inr(p.price)}</span>
                </div>
                <button
                  onClick={() => addItem(p, { size: p.sizes[1] || "M" })}
                  className="shrink-0 rounded-full border border-ink/25 bg-white px-3 py-1.5 text-[11px] text-ink transition hover:bg-ink hover:text-white"
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
