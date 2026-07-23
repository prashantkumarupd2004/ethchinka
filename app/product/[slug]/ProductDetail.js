"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { inr, discountPct } from "@/data/products";
import { useCart } from "@/components/CartContext";
import ProductCard from "@/components/ProductCard";

export default function ProductDetail({ product, related }) {
  const { addItem, setOpen } = useCart();
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const off = discountPct(product);

  return (
    <div className="wrap py-10">
      <nav className="mb-6 text-xs text-mocha">
        <Link href="/" className="link-underline">Home</Link> /{" "}
        <Link href={`/shop?category=${product.category}`} className="link-underline">
          {product.category}
        </Link>{" "}
        / <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="flex gap-3 sm:flex-col">
            {product.images.map((im, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(idx)}
                className={`relative h-20 w-16 overflow-hidden rounded-lg border ${
                  activeImg === idx ? "border-ink" : "border-transparent"
                }`}
              >
                <Image src={im} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
          <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-2xl bg-sand">
            <Image
              src={product.images[activeImg]}
              alt={product.name}
              fill
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* info */}
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-clay">
            {product.category} · {product.subcategory}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-ink">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold text-ink">
              {inr(product.price)}
            </span>
            {off > 0 && (
              <>
                <span className="text-base text-mocha line-through">
                  {inr(product.mrp)}
                </span>
                <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-cream">
                  {off}% OFF
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-mocha">Inclusive of all taxes</p>

          <p className="mt-6 text-sm leading-relaxed text-mocha">{product.desc}</p>

          {/* colors */}
          <div className="mt-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em]">
              Colour
            </p>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-ink/20 px-4 py-1.5 text-xs"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* sizes */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.15em]">
                Size
              </p>
              <button className="text-xs text-mocha underline">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-11 w-11 rounded-full border text-sm transition ${
                    size === s
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/20 text-ink hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* qty + add */}
          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-ink/20">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-3">
                −
              </button>
              <span className="w-8 text-center tabular-nums">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-3">
                +
              </button>
            </div>
            <button
              onClick={() => addItem(product, { size, qty })}
              className="btn-primary flex-1"
            >
              Add to bag
            </button>
          </div>

          <button
            onClick={() => {
              addItem(product, { size, qty });
              setOpen(true);
            }}
            className="btn-outline mt-3 w-full"
          >
            Buy it now
          </button>

          {/* reassurance */}
          <ul className="mt-8 space-y-2 border-t border-ink/10 pt-6 text-sm text-mocha">
            <li>✓ 7-day free returns — no questions asked</li>
            <li>✓ Free shipping on orders over ₹2,499</li>
            <li>✓ Secure checkout · Cash on delivery available</li>
          </ul>
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="section-title mb-8">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
