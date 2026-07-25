"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { useCart } from "@/components/CartContext";
import { useWishlist } from "@/components/WishlistContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import SearchOverlay from "@/components/SearchOverlay";
import { headerNav } from "@/data/products";

/* ═══════════════════════════════════════════════════════
   MEGA MENU DATA
   ═══════════════════════════════════════════════════════ */
const megaMenuData = {
  Dresses: {
    columns: [
      { title: "Dresses", links: ["New Arrivals", "Maxi Dresses", "Midi Dresses", "Mini Dresses", "Party Wear", "Casual Dresses"] },
    ],
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&h=750&q=85",
  },
  Kurtis: {
    columns: [
      { title: "Kurtis", links: ["New Arrivals", "Anarkali", "Straight Kurtis", "A-Line Kurtis", "Embroidered Kurtis", "All Kurtis"] },
    ],
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&h=750&q=85",
  },
  Tops: {
    columns: [
      { title: "Tops", links: ["New Arrivals", "Shirts", "Crop Tops", "Blouses", "Co-ords"] },
    ],
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&h=750&q=85",
  },
  Collections: {
    columns: [
      { title: "Collections", links: ["Summer Edit", "Festive Edit", "Wedding Edit", "Best Sellers", "Trending Now"] },
    ],
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&h=750&q=85",
  },
};

/* ═══════════════════════════════════════════════════════
   ICON COMPONENTS (Lucide-style, thin stroke)
   ═══════════════════════════════════════════════════════ */
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function ChevronDown() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
function MinusIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   ICON BUTTON (with hover circle)
   ═══════════════════════════════════════════════════════ */
function IconBtn({ children, onClick, href, ariaLabel, badge, className = "" }) {
  const style = {
    position: "relative",
    display: "grid",
    placeItems: "center",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border: "none",
    background: "transparent",
    color: "#1c1a17",
    cursor: "pointer",
    transition: "all 0.25s ease",
  };

  const hoverClass = "nav-icon-btn";

  const content = (
    <>
      {children}
      {badge > 0 && (
        <span
          style={{
            position: "absolute",
            top: "2px",
            right: "2px",
            width: "17px",
            height: "17px",
            borderRadius: "50%",
            background: "#1c1a17",
            color: "#fff",
            fontSize: "10px",
            fontWeight: 700,
            display: "grid",
            placeItems: "center",
            lineHeight: 1,
          }}
        >
          {badge}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={`${hoverClass} ${className}`} style={style}>
        {content}
      </Link>
    );
  }
  return (
    <button onClick={onClick} aria-label={ariaLabel} className={`${hoverClass} ${className}`} style={style}>
      {content}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════
   MEGA MENU DROPDOWN
   ═══════════════════════════════════════════════════════ */
function MegaMenu({ label, isOpen }) {
  const data = megaMenuData[label];
  if (!data) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: "100%",
        left: 0,
        right: 0,
        background: "#fff",
        borderTop: "1px solid rgba(28,26,23,0.06)",
        boxShadow: "0 20px 50px -15px rgba(28,26,23,0.12)",
        opacity: isOpen ? 1 : 0,
        transform: isOpen ? "translateY(0)" : "translateY(-8px)",
        pointerEvents: isOpen ? "auto" : "none",
        transition: "opacity 0.3s ease, transform 0.3s ease",
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "40px 40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 300px",
          gap: "40px",
          minHeight: "360px",
        }}
      >
        {/* Category columns */}
        {data.columns.map((col) => (
          <div key={col.title}>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#1c1a17",
                marginBottom: "20px",
                paddingBottom: "10px",
                borderBottom: "1px solid rgba(28,26,23,0.08)",
              }}
            >
              {col.title}
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {col.links.map((link) => (
                <li key={link} style={{ marginBottom: "12px" }}>
                  <Link
                    href={`/shop?category=${label}`}
                    className="mega-link"
                    style={{
                      fontSize: "13px",
                      color: "rgba(28,26,23,0.65)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Featured image */}
        <div
          style={{
            position: "relative",
            borderRadius: "12px",
            overflow: "hidden",
            gridColumn: "span 1",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.image}
            alt={`${label} collection`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "20px",
              background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
            }}
          >
            <Link
              href={`/shop?category=${label}`}
              style={{
                fontSize: "11px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#fff",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              Explore the Collection
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN NAVBAR COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function Navbar() {
  const { count, setOpen } = useCart();
  const { count: wishCount } = useWishlist();
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const megaTimeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleMegaEnter = (label) => {
    clearTimeout(megaTimeoutRef.current);
    setActiveMega(label);
  };
  const handleMegaLeave = () => {
    megaTimeoutRef.current = setTimeout(() => setActiveMega(null), 150);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ── Announcement Bar ── */}
      <AnnouncementBar />

      {/* ── Main Header ── */}
      <div
        style={{
          background: scrolled ? "rgba(255,255,255,0.92)" : "#fff",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: "1px solid rgba(28,26,23,0.06)",
          boxShadow: scrolled ? "0 4px 20px -8px rgba(28,26,23,0.08)" : "none",
          transition: "all 0.4s ease",
          position: "relative",
        }}
      >
        <nav
          style={{
            maxWidth: "1360px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            height: "80px",
            padding: "0 24px",
          }}
        >
          {/* ═══ LEFT: Logo ═══ */}
          <div style={{ justifySelf: "start" }}>
            <Link
              href="/"
              style={{ textDecoration: "none", display: "flex", alignItems: "center" }}
              aria-label="Home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="Ethnicka"
                style={{ height: "80px", width: "auto", objectFit: "contain", display: "block" }}
              />
            </Link>
          </div>

          {/* ═══ CENTER: Navigation (desktop) ═══ */}
          <div style={{ justifySelf: "center" }} className="hidden lg:block">
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                alignItems: "center",
                gap: "36px",
                margin: 0,
                padding: 0,
              }}
            >
              {headerNav.map((item) => (
                <li
                  key={item.label}
                  onMouseEnter={() => item.hasMega && handleMegaEnter(item.label)}
                  onMouseLeave={() => item.hasMega && handleMegaLeave()}
                  style={{ position: "relative" }}
                >
                  <Link
                    href={item.href}
                    className="nav-link"
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: activeMega === item.label ? "#b5894f" : "#1c1a17",
                      textDecoration: "none",
                      position: "relative",
                      padding: "8px 0",
                      display: "inline-block",
                      transition: "color 0.25s ease",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ═══ LEFT (mobile): Hamburger ═══ */}
          <div className="lg:hidden" style={{ justifySelf: "start" }}>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#1c1a17",
                padding: "4px",
              }}
            >
              <MenuIcon />
            </button>
          </div>

          {/* ═══ RIGHT: Icon actions ═══ */}
          <div
            style={{
              justifySelf: "end",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <IconBtn onClick={() => setSearchOpen(true)} ariaLabel="Search">
              <SearchIcon />
            </IconBtn>
            <IconBtn href="/login" ariaLabel="Account" className="hidden lg:grid">
              <UserIcon />
            </IconBtn>
            <IconBtn href="/wishlist" ariaLabel={`Wishlist, ${wishCount} items`} badge={wishCount} className="hidden lg:grid">
              <HeartIcon />
            </IconBtn>
            <IconBtn onClick={() => setOpen(true)} ariaLabel={`Shopping bag, ${count} items`} badge={count}>
              <BagIcon />
            </IconBtn>
          </div>
        </nav>

        {/* ── Mega Menu Dropdowns ── */}
        {headerNav
          .filter((item) => item.hasMega)
          .map((item) => (
            <div
              key={item.label}
              onMouseEnter={() => handleMegaEnter(item.label)}
              onMouseLeave={handleMegaLeave}
            >
              <MegaMenu label={item.label} isOpen={activeMega === item.label} />
            </div>
          ))}
      </div>

      {/* ═══════════════════════════════════════════════
           MOBILE DRAWER
         ═══════════════════════════════════════════════ */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        {/* backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(28,26,23,0.35)",
            opacity: menuOpen ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />

        {/* drawer panel */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "88%",
            maxWidth: "380px",
            height: "100%",
            background: "#fff",
            overflowY: "auto",
            transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
            transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* drawer header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 24px",
              borderBottom: "1px solid rgba(28,26,23,0.06)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Ethnicka"
              style={{ height: "58px", width: "auto", objectFit: "contain", display: "block" }}
            />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              style={{ background: "none", border: "none", cursor: "pointer", color: "#1c1a17", padding: "4px" }}
            >
              <CloseIcon />
            </button>
          </div>

          {/* drawer nav links */}
          <nav style={{ padding: "12px 0" }}>
            {headerNav.map((item) => (
              <div key={item.label}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 24px",
                    borderBottom: "1px solid rgba(28,26,23,0.04)",
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "#1c1a17",
                      textDecoration: "none",
                    }}
                  >
                    {item.label}
                  </Link>
                  {item.hasMega && megaMenuData[item.label] && (
                    <button
                      onClick={() =>
                        setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                      }
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#1c1a17",
                        padding: "4px",
                        transition: "transform 0.3s ease",
                        transform: mobileExpanded === item.label ? "rotate(180deg)" : "none",
                      }}
                      aria-label={`Toggle ${item.label} submenu`}
                    >
                      {mobileExpanded === item.label ? <MinusIcon /> : <PlusIcon />}
                    </button>
                  )}
                </div>

                {/* mobile accordion submenu */}
                {item.hasMega && megaMenuData[item.label] && (
                  <div
                    style={{
                      maxHeight: mobileExpanded === item.label ? "400px" : "0",
                      overflow: "hidden",
                      transition: "max-height 0.35s ease",
                      background: "#faf8f5",
                    }}
                  >
                    <div style={{ padding: "8px 24px 16px 40px" }}>
                      {megaMenuData[item.label].columns[0].links.map((link) => (
                        <Link
                          key={link}
                          href={`/shop?category=${item.label}`}
                          onClick={() => setMenuOpen(false)}
                          style={{
                            display: "block",
                            padding: "8px 0",
                            fontSize: "13px",
                            color: "rgba(28,26,23,0.6)",
                            textDecoration: "none",
                          }}
                        >
                          {link}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* bottom links */}
            <div style={{ padding: "24px", borderTop: "1px solid rgba(28,26,23,0.06)", marginTop: "12px" }}>
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 0",
                  fontSize: "13px",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  color: "#1c1a17",
                  textDecoration: "none",
                }}
              >
                <UserIcon /> Account
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 0",
                  fontSize: "13px",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  color: "#1c1a17",
                  textDecoration: "none",
                }}
              >
                <HeartIcon /> Wishlist
                {wishCount > 0 && (
                  <span style={{ color: "#b5894f", fontSize: "12px" }}>({wishCount})</span>
                )}
              </Link>
            </div>
          </nav>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
