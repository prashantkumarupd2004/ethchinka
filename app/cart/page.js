"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartContext";
import { inr } from "@/data/products";

const FREE_SHIP = 2499;

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, clear } = useCart();
  const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : 99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="wrap flex min-h-[50vh] flex-col items-center justify-center text-center">
        <h1 className="section-title">Your bag is empty</h1>
        <p className="mt-3 text-mocha">Discover pieces made to be lived in.</p>
        <Link href="/shop" className="btn-primary mt-8">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="wrap py-10">
      <h1 className="section-title mb-8">Your Bag</h1>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* items */}
        <div className="lg:col-span-2">
          <ul className="divide-y divide-ink/10">
            {items.map((i) => (
              <li key={i.key} className="flex gap-4 py-5">
                <Link
                  href={`/product/${i.slug}`}
                  className="relative h-32 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-sand"
                >
                  <Image src={i.image} alt={i.name} fill sizes="96px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-3">
                    <Link href={`/product/${i.slug}`} className="font-medium">
                      {i.name}
                    </Link>
                    <span className="font-semibold">{inr(i.price * i.qty)}</span>
                  </div>
                  <p className="text-sm text-mocha">Size: {i.size}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center rounded-full border border-ink/20">
                      <button onClick={() => updateQty(i.key, i.qty - 1)} className="px-3 py-1.5">
                        −
                      </button>
                      <span className="w-8 text-center text-sm tabular-nums">{i.qty}</span>
                      <button onClick={() => updateQty(i.key, i.qty + 1)} className="px-3 py-1.5">
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(i.key)}
                      className="text-sm text-mocha hover:text-terracotta"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <button onClick={clear} className="mt-4 text-sm text-mocha underline">
            Clear bag
          </button>
        </div>

        {/* summary */}
        <div className="h-fit rounded-2xl bg-sand p-6">
          <h2 className="font-serif text-2xl">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-mocha">Subtotal</dt>
              <dd className="font-medium">{inr(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mocha">Shipping</dt>
              <dd className="font-medium">
                {shipping === 0 ? "Free" : inr(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-3 text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-semibold">{inr(total)}</dd>
            </div>
          </dl>
          <button className="btn-primary mt-6 w-full">Proceed to checkout</button>
          <p className="mt-3 text-center text-[11px] text-mocha">
            Taxes included · 7-day free returns
          </p>
          <Link
            href="/shop"
            className="mt-4 block text-center text-sm text-mocha underline"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
