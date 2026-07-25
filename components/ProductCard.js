"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { inr } from "@/data/products";
import { useCart } from "@/components/CartContext";
import WishlistButton from "@/components/WishlistButton";
import Tilt3D from "@/components/Tilt3D";

// Badge palette — kept intentionally small and quiet so cards never look busy.
function Badge({ children, tone = "ink" }) {
  const tones = {
    ink: "bg-charcoal/85 text-white",
    sale: "bg-terracotta text-white",
    bestseller: "bg-bronze text-white",
  };
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] backdrop-blur-sm ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [hover, setHover] = useState(false);
  const off = product.discountPercentage || 0;

  return (
    <div
      className="group"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Tilt3D innerClassName="rounded-[1.5rem] shadow-luxe">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#ece6df]">
          <Link href={`/product/${product.slug}`} aria-label={product.name}>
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
                alt={`${product.name} alternate view`}
                fill
                sizes="(max-width:768px) 50vw, 25vw"
                className={`object-cover transition-opacity duration-700 ${
                  hover ? "opacity-100" : "opacity-0"
                }`}
              />
            )}
          </Link>

          {/* badges — stacked top-left, quiet and non-competing */}
          <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {product.isNew && <Badge>New In</Badge>}
            {product.isSale && off > 0 && <Badge tone="sale">-{off}%</Badge>}
            {product.isBestSeller && <Badge tone="bestseller">Best Seller</Badge>}
          </div>

          {/* wishlist — bound to global wishlist count */}
          <WishlistButton slug={product.slug} className="absolute right-3 top-3" />

          {/* quick add — appears on hover (desktop), always tappable on touch */}
          <button
            onClick={() => addItem(product, { size: product.sizes[1] || product.sizes[0] || "M" })}
            className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-full bg-white/95 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink opacity-100 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-ink hover:text-white md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.9">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Quick Add
          </button>
        </div>
      </Tilt3D>

      {/* meta row */}
      <div className="mt-3.5 px-0.5">
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-1 text-[14px] font-semibold text-ink hover:text-terracotta"
        >
          {product.name}
        </Link>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-[13.5px] font-medium text-ink">{inr(product.price)}</span>
          {off > 0 && (
            <>
              <span className="text-[12px] text-mocha/70 line-through">
                {inr(product.compareAtPrice)}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-terracotta">
                {off}% Off
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
