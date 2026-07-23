"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import SearchOverlay from "@/components/SearchOverlay";
import Logo from "@/components/Logo";

function Icon({ path, className = "h-[22px] w-[22px]" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {path}
    </svg>
  );
}

const primary = [
  { label: "Home", href: "/" },
  { label: "Hot Selling", href: "/shop?tag=trending" },
  { label: "Newly Added", href: "/shop?tag=new" },
];

function Badge({ n }) {
  return (
    <span className="absolute -right-2.5 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#d23c2e] px-1 text-[10px] font-semibold text-white">
      {n}
    </span>
  );
}

export default function Header() {
  const { count, setOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <AnnouncementBar />

      <div className="border-b border-maroon/15 bg-gradient-to-b from-[#f8e6d4] to-[#f2d8bf] shadow-[0_6px_24px_-16px_rgba(122,16,21,0.5)]">
        <div className="wrap grid h-[92px] grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* left: nav (desktop) / burger (mobile) */}
          <div className="flex items-center">
            <button
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Icon
                className="h-6 w-6 text-ink"
                path={<><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
              />
            </button>

            <nav className="hidden items-center gap-9 lg:flex">
              {primary.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="link-underline text-[13.5px] font-bold uppercase tracking-[0.08em] text-ink decoration-wine transition-colors hover:text-wine"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* center: logo */}
          <Logo />

          {/* right: account + icons */}
          <div className="flex items-center justify-end gap-6 text-ink">
            <Link
              href="/shop"
              className="link-underline hidden text-[14.5px] tracking-wide text-ink decoration-wine transition-colors hover:text-wine md:block"
            >
              Login / Register
            </Link>
            <button aria-label="Search" onClick={() => setSearchOpen(true)} className="hover:text-wine">
              <Icon path={<><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>} />
            </button>
            <Link href="/shop" aria-label="Wishlist" className="relative hidden hover:text-wine sm:block">
              <Icon path={<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />} />
              <Badge n={0} />
            </Link>
            <button aria-label="Cart" className="relative hover:text-wine" onClick={() => setOpen(true)}>
              <Icon path={<><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></>} />
              <Badge n={count} />
            </button>
          </div>
        </div>
      </div>

      {/* mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-peach p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-serif text-2xl italic text-maroon">ethnicka</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close" className="text-ink">
                <Icon path={<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>} />
              </button>
            </div>
            <ul className="space-y-1">
              {primary.map((item) => (
                <li key={item.label} className="border-b border-ink/10">
                  <Link
                    href={item.href}
                    className="block py-3 text-sm font-bold uppercase tracking-[0.08em] text-ink"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="border-b border-ink/10">
                <Link
                  href="/shop"
                  className="block py-3 text-sm text-ink/80"
                  onClick={() => setMobileOpen(false)}
                >
                  Login / Register
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
