"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartContext";
import { inr, byTag } from "@/data/products";

const FREE_SHIP = 2499;

export default function CartDrawer() {
  const { items, open, setOpen, removeItem, updateQty, subtotal, count } =
    useCart();

  const remaining = Math.max(0, FREE_SHIP - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIP) * 100);

  return (
    <>
      {/* overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-96 max-w-[90%] flex-col bg-cream shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 p-5">
          <h3 className="font-serif text-xl">Your Bag ({count})</h3>
          <button onClick={() => setOpen(false)} aria-label="Close cart">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* free shipping progress */}
        <div className="border-b border-ink/10 px-5 py-3">
          <p className="text-xs text-mocha">
            {remaining > 0 ? (
              <>
                Add <span className="font-semibold text-ink">{inr(remaining)}</span>{" "}
                more for free shipping
              </>
            ) : (
              <span className="font-semibold text-terracotta">
                You&apos;ve unlocked free shipping! 🎉
              </span>
            )}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sand">
            <div
              className="h-full rounded-full bg-terracotta transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col">
              <div className="flex flex-col items-center py-10 text-center">
                <p className="font-serif text-xl text-ink">Your bag is empty!</p>
                <p className="mt-2 text-sm text-mocha">
                  Let&apos;s find something you&apos;ll love.
                </p>
                <button onClick={() => setOpen(false)} className="btn-primary mt-6">
                  Start shopping
                </button>
              </div>
              <Upsell />
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((i) => (
                <li key={i.key} className="flex gap-3">
                  <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-sand">
                    <Image
                      src={i.image}
                      alt={i.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <p className="text-sm font-medium">{i.name}</p>
                      <button
                        onClick={() => removeItem(i.key)}
                        className="text-xs text-mocha hover:text-terracotta"
                        aria-label="Remove"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-xs text-mocha">Size: {i.size}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-ink/20">
                        <button
                          onClick={() => updateQty(i.key, i.qty - 1)}
                          className="px-3 py-1 text-sm"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm tabular-nums">
                          {i.qty}
                        </span>
                        <button
                          onClick={() => updateQty(i.key, i.qty + 1)}
                          className="px-3 py-1 text-sm"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold">
                        {inr(i.price * i.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {items.length > 0 && <Upsell />}
        </div>

        {/* footer */}
        {items.length > 0 && (
          <div className="border-t border-ink/10 p-5">
            <div className="mb-3 flex justify-between text-sm">
              <span className="text-mocha">Subtotal</span>
              <span className="font-semibold">{inr(subtotal)}</span>
            </div>
            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Checkout
            </Link>
            <p className="mt-3 text-center text-[11px] text-mocha">
              7-day free returns · No questions asked
            </p>
          </div>
        )}
      </aside>
    </>
  );
}

function Upsell() {
  const { addItem } = useCart();
  const picks = byTag("trending").slice(0, 3);
  return (
    <div className="mt-8 border-t border-ink/10 pt-5">
      <p className="eyebrow mb-4">You might also like</p>
      <ul className="space-y-4">
        {picks.map((p) => (
          <li key={p.slug} className="flex items-center gap-3">
            <div className="relative h-16 w-14 flex-shrink-0 overflow-hidden rounded-md bg-sand">
              <Image src={p.images[0]} alt={p.name} fill sizes="56px" className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="line-clamp-1 text-xs text-ink">{p.name}</p>
              <p className="text-xs text-mocha">{inr(p.price)}</p>
            </div>
            <button
              onClick={() => addItem(p, { size: p.sizes[1] || "M" })}
              className="border border-ink px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-ink hover:bg-ink hover:text-cream"
            >
              Add
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
