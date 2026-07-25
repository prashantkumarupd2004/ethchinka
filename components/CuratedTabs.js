"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

/* ═══════════════════════════════════════════════════════
   PINTEREST-STYLE MASONRY CAROUSEL
   Premium fashion lookbook with staggered heights,
   hover overlays, and horizontal scrolling
   ═══════════════════════════════════════════════════════ */

const pins = [
  {
    id: 1,
    image: "/images/pins/bridal.png",
    title: "Bridal Edit",
    subtitle: "Wedding Season",
    tag: "TRENDING",
    likes: 2847,
    href: "/shop?collection=bridal",
    height: "tall", // tall = 420px
    color: "#2a1f1a",
  },
  {
    id: 2,
    image: "/images/pins/casual.png",
    title: "Everyday Chic",
    subtitle: "Casual Kurtis",
    tag: "NEW",
    likes: 1562,
    href: "/shop?category=Kurtis",
    height: "short", // short = 300px
    color: "#1a2a2e",
  },
  {
    id: 3,
    image: "/images/pins/party.png",
    title: "Party Glam",
    subtitle: "Evening Wear",
    tag: "POPULAR",
    likes: 3201,
    href: "/shop?category=Dresses",
    height: "medium", // medium = 360px
    color: "#0f1f14",
  },
  {
    id: 4,
    image: "/images/pins/summer.png",
    title: "Summer Breeze",
    subtitle: "Light & Airy",
    tag: "SEASONAL",
    likes: 1894,
    href: "/shop?tag=summer",
    height: "tall",
    color: "#2e2a1a",
  },
  {
    id: 5,
    image: "/images/pins/festive.png",
    title: "Festive Royale",
    subtitle: "Celebration Wear",
    tag: "EDITOR'S PICK",
    likes: 4102,
    href: "/shop?collection=festive",
    height: "medium",
    color: "#1a0f2e",
  },
  {
    id: 6,
    image: "/images/pins/minimal.png",
    title: "Minimal Luxe",
    subtitle: "Contemporary",
    tag: "CURATED",
    likes: 2156,
    href: "/shop?tag=trending",
    height: "short",
    color: "#2a2620",
  },
  {
    id: 7,
    image: "/images/pins/bridal.png",
    title: "Heritage Craft",
    subtitle: "Artisan Collection",
    tag: "EXCLUSIVE",
    likes: 3567,
    href: "/shop",
    height: "tall",
    color: "#1f1a0f",
  },
  {
    id: 8,
    image: "/images/pins/party.png",
    title: "Date Night",
    subtitle: "After Dark",
    tag: "HOT",
    likes: 2789,
    href: "/shop?category=Dresses",
    height: "short",
    color: "#0f1a1f",
  },
];

const heightMap = {
  tall: "420px",
  medium: "360px",
  short: "300px",
};

/* ── Heart icon ── */
function HeartIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill={filled ? "#e74c3c" : "none"}
      stroke={filled ? "#e74c3c" : "currentColor"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

/* ── Bookmark icon ── */
function BookmarkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

/* ── Share icon ── */
function ShareIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  );
}

/* ── Single Pinterest Pin Card ── */
function PinCard({ pin, index }) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      style={{
        flex: "0 0 auto",
        width: "280px",
        marginTop: index % 2 === 0 ? "0px" : "40px",
      }}
    >
      <Link
        href={pin.href}
        className="group block"
        style={{ textDecoration: "none" }}
      >
        <div
          className="pin-card"
          style={{
            position: "relative",
            height: heightMap[pin.height],
            borderRadius: "20px",
            overflow: "hidden",
            background: pin.color,
          }}
        >
          {/* image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pin.image}
            alt={pin.title}
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.7s cubic-bezier(0.25,0.1,0.25,1)",
            }}
            className="group-hover:scale-110"
          />

          {/* dark gradient overlay (appears on hover) */}
          <div
            className="pin-overlay"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.2) 100%)",
              opacity: 0,
              transition: "opacity 0.4s ease",
            }}
          />

          {/* top tag badge */}
          <div
            style={{
              position: "absolute",
              top: "14px",
              left: "14px",
              zIndex: 5,
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "5px 12px",
                borderRadius: "50px",
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(8px)",
                fontSize: "9px",
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#1c1a17",
              }}
            >
              {pin.tag}
            </span>
          </div>

          {/* top-right actions (appear on hover) */}
          <div
            className="pin-actions-top"
            style={{
              position: "absolute",
              top: "14px",
              right: "14px",
              zIndex: 5,
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              opacity: 0,
              transform: "translateY(-8px)",
              transition: "all 0.3s ease 0.1s",
            }}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setLiked(!liked);
              }}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(8px)",
                border: "none",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
                color: liked ? "#e74c3c" : "#1c1a17",
                transition: "transform 0.2s ease",
              }}
              className="hover:scale-110"
            >
              <HeartIcon filled={liked} />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(8px)",
                border: "none",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
                color: "#1c1a17",
              }}
              className="hover:scale-110"
            >
              <BookmarkIcon />
            </button>
          </div>

          {/* bottom content overlay */}
          <div
            className="pin-content"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "20px",
              zIndex: 5,
              transform: "translateY(10px)",
              opacity: 0,
              transition: "all 0.4s ease",
            }}
          >
            <p
              style={{
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#b5894f",
                margin: 0,
              }}
            >
              {pin.subtitle}
            </p>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#fff",
                margin: "6px 0 0",
                lineHeight: 1.2,
                fontFamily: "var(--font-playfair), Georgia, serif",
              }}
            >
              {pin.title}
            </h3>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "14px",
              }}
            >
              {/* likes */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "11px",
                }}
              >
                <HeartIcon filled={false} />
                <span>{(liked ? pin.likes + 1 : pin.likes).toLocaleString()}</span>
              </div>

              {/* share & explore */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.15)",
                    border: "none",
                    cursor: "pointer",
                    display: "grid",
                    placeItems: "center",
                    color: "#fff",
                  }}
                >
                  <ShareIcon />
                </button>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "7px 16px",
                    borderRadius: "50px",
                    background: "#b5894f",
                    color: "#fff",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Explore
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* always-visible subtle bottom gradient */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "100px",
              background: "linear-gradient(to top, rgba(0,0,0,0.35), transparent)",
              pointerEvents: "none",
            }}
          />

          {/* always-visible bottom title */}
          <div
            className="pin-title-static"
            style={{
              position: "absolute",
              bottom: "16px",
              left: "16px",
              zIndex: 4,
              transition: "opacity 0.3s ease",
            }}
          >
            <p
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#fff",
                margin: 0,
                fontFamily: "var(--font-playfair), Georgia, serif",
                textShadow: "0 2px 8px rgba(0,0,0,0.3)",
              }}
            >
              {pin.title}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Scroll Arrow ── */
function ScrollArrow({ direction, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === "left" ? "Scroll left" : "Scroll right"}
      className="hero-arrow-btn"
      style={{
        width: "46px",
        height: "46px",
        borderRadius: "50%",
        background: "#fff",
        border: "1px solid rgba(28,26,23,0.08)",
        boxShadow: "0 6px 20px -6px rgba(28,26,23,0.1)",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        color: "#1c1a17",
        transition: "all 0.3s ease",
        flexShrink: 0,
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {direction === "left" ? (
          <polyline points="15 18 9 12 15 6" />
        ) : (
          <polyline points="9 6 15 12 9 18" />
        )}
      </svg>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function CuratedTabs() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  /* ── Auto-scroll (desktop only, gentle 4s interval) ── */
  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;
    const timer = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 10;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 310, behavior: "smooth" });
      }
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = dir === "left" ? -340 : 340;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section

      style={{
        padding: "60px 0 70px",
        background: "#FAF8F4",
        overflow: "hidden",
      }}
    >
      {/* ── Header row ── */}
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "36px",
        }}
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#b5894f",
              margin: "0 0 10px",
            }}
          >
            Get Inspired
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: 500,
              color: "#1c1a17",
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            Style <span style={{ fontStyle: "italic", color: "#b5894f" }}>Board</span>
          </motion.h2>
        </div>

        {/* scroll arrows */}
        <div style={{ display: "flex", gap: "10px" }}>
          <ScrollArrow
            direction="left"
            onClick={() => scroll("left")}
          />
          <ScrollArrow
            direction="right"
            onClick={() => scroll("right")}
          />
        </div>
      </div>

      {/* ── Pinterest masonry scroll rail ── */}
      <div
        ref={scrollRef}
        className="no-scrollbar"
        style={{
          display: "flex",
          gap: "18px",
          overflowX: "auto",
          overflowY: "visible",
          paddingLeft: "max(24px, calc((100vw - 1360px) / 2 + 24px))",
          paddingRight: "60px",
          paddingBottom: "50px",
          scrollSnapType: "x proximity",
          touchAction: "pan-x pan-y",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {pins.map((pin, i) => (
          <div key={pin.id} style={{ scrollSnapAlign: "start" }}>
            <PinCard pin={pin} index={i} />
          </div>
        ))}
      </div>

      {/* ── View All link ── */}
      <div style={{ textAlign: "center", marginTop: "-10px" }}>
        <Link
          href="/shop"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "14px 36px",
            borderRadius: "50px",
            border: "1px solid rgba(28,26,23,0.15)",
            background: "transparent",
            color: "#1c1a17",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "all 0.3s ease",
          }}
          className="hero-btn-secondary"
        >
          View All Styles
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
