"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useWishlist } from "@/components/WishlistContext";
import { products } from "@/data/products";

export default function WishlistPage() {
  const { slugs } = useWishlist();
  const list = products.filter((p) => slugs.includes(p.slug));

  return (
    <div className="wrap py-10">
      <nav className="mb-6 text-xs text-mocha">
        <Link href="/" className="link-underline">
          Home
        </Link>{" "}
        / <span className="text-ink">Wishlist</span>
      </nav>

      <div className="mb-10">
        <h1 className="section-title">Your Wishlist</h1>
        <p className="mt-1 text-sm text-mocha">
          {list.length} {list.length === 1 ? "saved style" : "saved styles"}
        </p>
      </div>

      {list.length === 0 ? (
        <div className="flex flex-col items-center gap-6 py-24 text-center">
          <p className="max-w-sm text-mocha">
            Your wishlist is empty. Tap the heart on any piece to save it here.
          </p>
          <Link href="/shop" className="btn-primary">
            Explore the Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
