"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartContext";
import SearchOverlay from "@/components/SearchOverlay";

const linksLeft = [
  { label: "New Arrivals", href: "/shop?tag=new" },
  { label: "Women", href: "/shop" },
  { label: "Men", href: "/shop" },
];
const linksRight = [
  { label: "Collections", href: "/shop" },
  { label: "About", href: "#" },
  { label: "Journal", href: "#" },
];
const links = [...linksLeft, ...linksRight];

function Icon({ path, className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {path}
    </svg>
  );
}

export default function Navbar() {
  const { count, setOpen } = useCart();
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoOk, setLogoOk] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !overHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        solid
          ? "border-b border-charcoal/10 bg-ivory/85 shadow-[0_10px_30px_-25px_rgba(28,26,23,0.8)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto grid h-28 w-full max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-12 text-charcoal">
        {/* left: nav links (desktop) / burger (mobile) */}
        <div className="flex items-center">
          <button aria-label="Open menu" onClick={() => setMenuOpen(true)} className="lg:hidden hover:text-bronze">
            <Icon path={<><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>} />
          </button>
          <ul className="hidden items-center gap-7 lg:flex">
            {linksLeft.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link-underline text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal/90 hover:text-charcoal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* center: logo */}
        <Link href="/" className="flex flex-col items-center leading-none" aria-label="Aaravaa home">
          {logoOk ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src="/logo.png"
              alt="Aaravaa"
              className="h-20 w-auto object-contain md:h-24"
              onError={() => setLogoOk(false)}
            />
          ) : (
            <>
              <span className="font-serif text-2xl tracking-[0.4em] md:text-[1.7rem]">AARAVAA</span>
              <span className="mt-1 text-[8px] tracking-[0.45em] text-charcoal/60">· EST. 2020 ·</span>
            </>
          )}
        </Link>

        {/* right: nav links + actions */}
        <div className="flex items-center justify-end gap-7">
          <ul className="hidden items-center gap-7 lg:flex">
            {linksRight.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link-underline text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal/90 hover:text-charcoal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden h-5 w-px bg-charcoal/20 lg:block" />
          <div className="flex items-center gap-5">
            <button aria-label="Search" onClick={() => setSearchOpen(true)} className="hover:text-bronze">
              <Icon path={<><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>} />
            </button>
            <Link href="/login" aria-label="Account" className="hidden hover:text-bronze sm:block">
              <Icon path={<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>} />
            </Link>
            <button aria-label={`Shopping bag, ${count} items`} onClick={() => setOpen(true)} className="relative hover:text-bronze">
              <Icon path={<><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></>} />
              <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-bronze px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-charcoal/40" onClick={() => setMenuOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-ivory p-7">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-serif text-xl tracking-[0.3em] text-charcoal">AARAVAA</span>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="text-charcoal">
                <Icon path={<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>} />
              </button>
            </div>
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.label} className="border-b border-charcoal/10">
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3.5 text-[13px] uppercase tracking-[0.15em] text-charcoal"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
