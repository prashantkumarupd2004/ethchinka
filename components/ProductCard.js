"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { inr, discountPct } from "@/data/products";
import { useCart } from "@/components/CartContext";
import Tilt3D from "@/components/Tilt3D";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [hover, setHover] = useState(false);
  const [saved, setSaved] = useState(false);
  const off = discountPct(product);

  return (
    <div
      className="group"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Tilt3D innerClassName="rounded-[1.5rem] shadow-luxe">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#ece6df]">
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width:768px) 50vw, 25vw"
            className={`object-cover transition-opacity duration-700 ${
              hover && product.images[1] ? "opacity-0" : "opacity-100"
            }`}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate`}
              fill
              sizes="(max-width:768px) 50vw, 25vw"
              className={`object-cover transition-opacity duration-700 ${
                hover ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </Link>

        {/* tag badge top-left */}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-black/45 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        {/* wishlist bookmark top-right */}
        <button
          onClick={() => setSaved((s) => !s)}
          aria-label="Save to wishlist"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-ink shadow-sm backdrop-blur-sm transition hover:bg-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
          </svg>
        </button>

        {/* image dots */}
        {product.images[1] && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            <span className={`h-1.5 w-1.5 rounded-full transition ${!hover ? "bg-white" : "bg-white/50"}`} />
            <span className={`h-1.5 w-1.5 rounded-full transition ${hover ? "bg-white" : "bg-white/50"}`} />
          </div>
        )}
      </div>
      </Tilt3D>

      {/* meta row: name + price left, Add pill right */}
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-1 text-[15px] font-semibold text-ink"
          >
            {product.name}
          </Link>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="text-[13px] text-mocha">
              ({inr(product.price)}.00)
            </span>
            {off > 0 && (
              <span className="text-[12px] text-mocha/70 line-through">
                {inr(product.mrp)}.00
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => addItem(product, { size: product.sizes[1] || "M" })}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-ink/25 bg-white px-4 py-2.5 text-[12px] font-medium text-ink transition hover:bg-ink hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>
    </div>
  );
}
