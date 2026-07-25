"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [slugs, setSlugs] = useState([]);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ethnicka-wishlist");
      if (saved) setSlugs(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ethnicka-wishlist", JSON.stringify(slugs));
    } catch {}
  }, [slugs]);

  const has = (slug) => slugs.includes(slug);

  const toggle = (slug) =>
    setSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );

  const remove = (slug) =>
    setSlugs((prev) => prev.filter((s) => s !== slug));

  const count = useMemo(() => slugs.length, [slugs]);

  const value = { slugs, has, toggle, remove, count };

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
};
