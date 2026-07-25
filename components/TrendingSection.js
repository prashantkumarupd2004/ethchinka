"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/components/CartContext";

/* ═══════════════════════════════════════════════════════
   1. DEFAULT TRENDING PRODUCTS DATA
   ═══════════════════════════════════════════════════════ */
export const defaultTrendingProducts = [
  {
    id: "t1",
    name: "Saffron Anarkali Kurti",
    slug: "saffron-anarkali-kurti",
    image: "/images/trending/saffron-anarkali.png",
    price: 2490,
    compareAt: 3200,
    discount: 22,
    badges: ["NEW IN", "BEST SELLER"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "t2",
    name: "Terracotta Maxi Dress",
    slug: "terracotta-maxi-dress",
    image: "/images/trending/terracotta-maxi.png",
    price: 3290,
    compareAt: 4100,
    discount: 20,
    badges: ["NEW IN"],
    sizes: ["S", "M", "L"],
  },
  {
    id: "t3",
    name: "Rust Halter Top",
    slug: "rust-halter-top",
    image: "/images/trending/rust-halter.png",
    price: 1290,
    compareAt: 1700,
    discount: 24,
    badges: [],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "t4",
    name: "Blush Tiered Skirt",
    slug: "blush-tiered-skirt",
    image: "/images/trending/blush-skirt.png",
    price: 2290,
    compareAt: 2900,
    discount: 21,
    badges: ["NEW IN"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "t5",
    name: "Ivory Corset Kurti",
    slug: "ivory-corset-kurti",
    image: "/images/trending/saffron-anarkali.png",
    price: 2890,
    compareAt: 3600,
    discount: 20,
    badges: ["BEST SELLER"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "t6",
    name: "Terracotta Maxi Dress",
    slug: "terracotta-maxi-dress",
    image: "/images/trending/terracotta-maxi.png",
    price: 3290,
    compareAt: 4100,
    discount: 20,
    badges: ["NEW IN"],
    sizes: ["S", "M", "L"],
  },
];

/* ═══════════════════════════════════════════════════════
   2. FESTIVE COLLECTION PRODUCTS DATA
   ═══════════════════════════════════════════════════════ */
export const festiveProducts = [
  {
    id: "f1",
    name: "Royal Gold Zari Lehenga",
    slug: "royal-gold-zari-lehenga",
    image: "/images/festive/gold-lehenga.png",
    price: 5999,
    compareAt: 7500,
    discount: 20,
    badges: ["EXCLUSIVE", "BEST SELLER"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "f2",
    name: "Emerald Green Sharara Set",
    slug: "emerald-green-sharara-set",
    image: "/images/festive/emerald-sharara.png",
    price: 3890,
    compareAt: 4800,
    discount: 19,
    badges: ["NEW IN"],
    sizes: ["S", "M", "L"],
  },
  {
    id: "f3",
    name: "Terracotta Anarkali Dress",
    slug: "terracotta-anarkali-dress",
    image: "/images/hero/slide-3.png",
    price: 3490,
    compareAt: 4200,
    discount: 17,
    badges: ["FESTIVE"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "f4",
    name: "Royal Blue Lehenga Set",
    slug: "royal-blue-lehenga-set",
    image: "/images/hero/slide-4.png",
    price: 5490,
    compareAt: 6900,
    discount: 20,
    badges: ["LIMITED EDIT"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "f5",
    name: "Royal Gold Zari Lehenga",
    slug: "royal-gold-zari-lehenga",
    image: "/images/festive/gold-lehenga.png",
    price: 5999,
    compareAt: 7500,
    discount: 20,
    badges: ["BEST SELLER"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "f6",
    name: "Emerald Green Sharara Set",
    slug: "emerald-green-sharara-set",
    image: "/images/festive/emerald-sharara.png",
    price: 3890,
    compareAt: 4800,
    discount: 19,
    badges: ["FESTIVE"],
    sizes: ["S", "M", "L"],
  },
];

/* ═══════════════════════════════════════════════════════
   3. MOST WANTED PRODUCTS DATA
   ═══════════════════════════════════════════════════════ */
export const mostWantedProducts = [
  {
    id: "m1",
    name: "Floral Organza Saree Set",
    slug: "floral-organza-set",
    image: "/images/hero/slide-1.png",
    price: 2299,
    compareAt: 2999,
    discount: 23,
    badges: ["RESTOCKED", "BEST SELLER"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "m2",
    name: "Sage Embroidered Kurta Set",
    slug: "sage-kurta-set",
    image: "/images/hero/slide-2.png",
    price: 2890,
    compareAt: 3600,
    discount: 20,
    badges: ["BEST SELLER"],
    sizes: ["S", "M", "L"],
  },
  {
    id: "m3",
    name: "Saffron Anarkali Kurti",
    slug: "saffron-anarkali-kurti-mw",
    image: "/images/trending/saffron-anarkali.png",
    price: 2490,
    compareAt: 3200,
    discount: 22,
    badges: ["MUST HAVE"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "m4",
    name: "Terracotta Maxi Dress",
    slug: "terracotta-maxi-dress-mw",
    image: "/images/trending/terracotta-maxi.png",
    price: 3290,
    compareAt: 4100,
    discount: 20,
    badges: ["TOP RATED"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "m5",
    name: "Floral Organza Saree Set",
    slug: "floral-organza-set",
    image: "/images/hero/slide-1.png",
    price: 2299,
    compareAt: 2999,
    discount: 23,
    badges: ["BEST SELLER"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "m6",
    name: "Sage Embroidered Kurta Set",
    slug: "sage-kurta-set",
    image: "/images/hero/slide-2.png",
    price: 2890,
    compareAt: 3600,
    discount: 20,
    badges: ["RESTOCKED"],
    sizes: ["S", "M", "L"],
  },
];

/* ═══════════════════════════════════════════════════════
   BADGE COMPONENT
   ═══════════════════════════════════════════════════════ */
function Badge({ type, children }) {
  const styles = {
    "NEW IN": { background: "rgba(28,26,23,0.85)", color: "#fff" },
    "BEST SELLER": { background: "#b5894f", color: "#fff" },
    "EXCLUSIVE": { background: "#1c1a17", color: "#fff" },
    "FESTIVE": { background: "#b5894f", color: "#fff" },
    "RESTOCKED": { background: "#2e7d32", color: "#fff" },
    "MUST HAVE": { background: "#b5894f", color: "#fff" },
    "TOP RATED": { background: "rgba(28,26,23,0.85)", color: "#fff" },
    "LIMITED EDIT": { background: "#c06a45", color: "#fff" },
    discount: { background: "#c06a45", color: "#fff" },
  };
  const s = styles[type] || styles["NEW IN"];
  return (
    <span
      style={{
        display: "inline-block",
        padding: "5px 12px",
        borderRadius: "50px",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        ...s,
      }}
    >
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════
   WISHLIST HEART BUTTON
   ═══════════════════════════════════════════════════════ */
function WishlistBtn() {
  const [liked, setLiked] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setLiked(!liked);
      }}
      aria-label="Add to wishlist"
      className="trending-wishlist-btn"
      style={{
        position: "absolute",
        top: "14px",
        right: "14px",
        zIndex: 10,
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        border: "none",
        boxShadow: "0 4px 14px -4px rgba(28,26,23,0.1)",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        transition: "all 0.25s ease",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill={liked ? "#e74c3c" : "none"}
        stroke={liked ? "#e74c3c" : "#1c1a17"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════
   ADD TO BAG BUTTON
   ═══════════════════════════════════════════════════════ */
function AddToBagBtn({ onClick }) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      aria-label="Add to bag"
      className="trending-bag-btn"
      style={{
        width: "42px",
        height: "42px",
        borderRadius: "50%",
        background: "#fff",
        border: "1px solid rgba(181,137,79,0.25)",
        boxShadow: "0 4px 12px -4px rgba(28,26,23,0.08)",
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
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════
   PRODUCT CARD
   ═══════════════════════════════════════════════════════ */
function TrendingCard({ product, index }) {
  const { addItem } = useCart();
  const [activeColor, setActiveColor] = useState(0);

  const colors = [
    { name: "Saffron Gold", hex: "#b5894f" },
    { name: "Warm Ivory", hex: "#e9e3db" },
    { name: "Terracotta", hex: "#c06a45" },
    { name: "Emerald", hex: "#2d5a4c" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      data-card
      className="trending-card group w-[220px] sm:w-[260px] lg:w-[calc(25%-15px)]"
      style={{
        flex: "0 0 auto",
        scrollSnapAlign: "start",
      }}
    >
      {/* Image container — wrapped in Link so clicking the photo opens product */}
      <Link href={`/product/${product.slug}`} style={{ textDecoration: "none", display: "block" }}>
        <div
          style={{
            position: "relative",
            aspectRatio: "4/5",
            borderRadius: "24px",
            overflow: "hidden",
            background: "#f5f0ea",
            boxShadow: "0 8px 30px -10px rgba(28,26,23,0.1)",
            transition: "all 0.5s cubic-bezier(0.25,0.1,0.25,1)",
            cursor: "pointer",
          }}
          className="group-hover:shadow-lg group-hover:-translate-y-1"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />

          {/* Badges — top-left stacked */}
          <div
            style={{
              position: "absolute",
              top: "14px",
              left: "14px",
              zIndex: 5,
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            {product.badges.map((b) => (
              <Badge key={b} type={b}>
                {b}
              </Badge>
            ))}
            {product.discount > 0 && (
              <Badge type="discount">-{product.discount}%</Badge>
            )}
          </div>

          {/* Wishlist — top-right */}
          <WishlistBtn />
        </div>
      </Link>

      {/* Product info */}
      <div
        style={{
          padding: "14px 4px 0",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "10px",
        }}
      >
        <div style={{ minWidth: 0 }}>
          <Link
            href={`/product/${product.slug}`}
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#1c1a17",
              textDecoration: "none",
              display: "block",
              lineHeight: 1.3,
              transition: "color 0.2s",
            }}
            className="hover:text-[#b5894f]"
          >
            {product.name}
          </Link>

          {/* Interactive Color Swatches */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "6px" }}>
            {colors.map((c, i) => (
              <button
                key={c.name}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveColor(i);
                }}
                title={c.name}
                aria-label={`Select ${c.name} color`}
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  backgroundColor: c.hex,
                  border: activeColor === i ? "2px solid #1c1a17" : "1px solid rgba(0,0,0,0.15)",
                  boxShadow: activeColor === i ? "0 0 0 1px #b5894f" : "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.2s ease",
                }}
              />
            ))}
            <span
              style={{
                fontSize: "10px",
                fontWeight: 500,
                color: "rgba(28,26,23,0.45)",
                marginLeft: "2px",
              }}
            >
              {colors[activeColor].name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "6px",
            }}
          >
            <span
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: "#1c1a17",
              }}
            >
              ₹{product.price.toLocaleString()}
            </span>
            {product.compareAt > 0 && (
              <span
                style={{
                  fontSize: "12px",
                  color: "rgba(28,26,23,0.4)",
                  textDecoration: "line-through",
                }}
              >
                ₹{product.compareAt.toLocaleString()}
              </span>
            )}
            {product.discount > 0 && (
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#c06a45",
                  letterSpacing: "0.02em",
                }}
              >
                {product.discount}% OFF
              </span>
            )}
          </div>
        </div>

        {/* Add-to-bag */}
        <AddToBagBtn
          onClick={() =>
            addItem(
              {
                slug: product.slug,
                name: product.name,
                price: product.price,
                images: [product.image],
                sizes: product.sizes,
              },
              { size: product.sizes[1] || "M" }
            )
          }
        />
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   CAROUSEL ARROW
   ═══════════════════════════════════════════════════════ */
function CarouselArrow({ direction, onClick, visible }) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous" : "Next"}
      className="hero-arrow-btn hidden md:grid"
      style={{
        position: "absolute",
        top: "40%",
        [direction === "prev" ? "left" : "right"]: "-24px",
        zIndex: 20,
        width: "52px",
        height: "52px",
        borderRadius: "50%",
        background: "#fff",
        border: "1px solid rgba(28,26,23,0.06)",
        boxShadow: "0 8px 24px -8px rgba(28,26,23,0.12)",
        cursor: "pointer",
        placeItems: "center",
        color: "#1c1a17",
        transition: "all 0.3s ease",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {direction === "prev" ? (
          <polyline points="15 18 9 12 15 6" />
        ) : (
          <polyline points="9 6 15 12 9 18" />
        )}
      </svg>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN REUSABLE LUXURY SECTION COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function TrendingSection({
  eyebrow = "WHAT EVERYONE'S WEARING",
  title = "Trending Now",
  description = "Handpicked styles loved by everyone this week",
  href = "/shop?tag=trending",
  btnText = "View All",
  products = defaultTrendingProducts,
}) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const items = products || defaultTrendingProducts;
  const totalPages = Math.ceil(items.length / 4);

  const drag = useRef({ down: false, startX: 0, scroll: 0, moved: false });

  const updateScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 10);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);

    const scrollPercent = el.scrollLeft / (el.scrollWidth - el.clientWidth || 1);
    const page = Math.round(scrollPercent * (totalPages - 1));
    setActiveIdx(Math.min(page, totalPages - 1));
  }, [totalPages]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScroll();
    el.addEventListener("scroll", updateScroll, { passive: true });
    return () => el.removeEventListener("scroll", updateScroll);
  }, [updateScroll]);

  const scrollByCards = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const step = card
      ? card.getBoundingClientRect().width + 20
      : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const goToPage = (page) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({
      left: (page / (totalPages - 1)) * maxScroll,
      behavior: "smooth",
    });
  };

  // Pointer drag (desktop mouse only)
  const onPointerDown = (e) => {
    const el = trackRef.current;
    if (!el || e.pointerType !== "mouse") return;
    drag.current = {
      down: true,
      startX: e.clientX,
      scroll: el.scrollLeft,
      moved: false,
    };
  };
  const onPointerMove = (e) => {
    const el = trackRef.current;
    if (!el || !drag.current.down || e.pointerType !== "mouse") return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.scroll - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
  };

  return (
    <section
      style={{
        padding: "70px 0 60px",
        background: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle decorative background elements */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "900px",
          height: "900px",
          borderRadius: "50%",
          border: "1px solid rgba(181,137,79,0.04)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "30%",
          right: "-100px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,240,234,0.5), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "0 24px", position: "relative" }}>
        {/* ═══ SECTION HEADER ═══ */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "40px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              style={{
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#b5894f",
                margin: "0 0 12px",
              }}
            >
              {eyebrow}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 500,
                color: "#1c1a17",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              {title}
            </h2>
            <p
              style={{
                fontSize: "14px",
                color: "rgba(28,26,23,0.45)",
                margin: "12px 0 0",
                lineHeight: 1.5,
              }}
            >
              {description}
            </p>
            {/* thin gold line */}
            <div
              style={{
                width: "50px",
                height: "2px",
                background: "linear-gradient(90deg, #b5894f, rgba(181,137,79,0.2))",
                marginTop: "14px",
                borderRadius: "1px",
              }}
            />
          </motion.div>

          {/* View All button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href={href}
              className="hero-btn-secondary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "13px 28px",
                borderRadius: "50px",
                border: "1px solid rgba(181,137,79,0.3)",
                background: "#fff",
                color: "#1c1a17",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
            >
              {btnText}
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* ═══ PRODUCT CAROUSEL ═══ */}
        <div style={{ position: "relative" }}>
          <div
            ref={trackRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={(e) => {
              if (drag.current.moved) {
                e.preventDefault();
                e.stopPropagation();
                drag.current.moved = false;
              }
            }}
            className="no-scrollbar"
            style={{
              display: "flex",
              gap: "16px",
              overflowX: "auto",
              scrollSnapType: "x proximity",
              paddingBottom: "8px",
              touchAction: "pan-x pan-y",
              WebkitOverflowScrolling: "touch",
              cursor: "grab",
            }}
          >
            {items.map((product, i) => (
              <TrendingCard key={product.id || i} product={product} index={i} />
            ))}
          </div>

          {/* Carousel arrows */}
          <CarouselArrow
            direction="prev"
            onClick={() => scrollByCards(-1)}
            visible={canPrev}
          />
          <CarouselArrow
            direction="next"
            onClick={() => scrollByCards(1)}
            visible={canNext}
          />
        </div>

        {/* ═══ PAGINATION DOTS ═══ */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginTop: "32px",
          }}
        >
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToPage(i)}
              aria-label={`Go to page ${i + 1}`}
              style={{
                width: activeIdx === i ? "28px" : "10px",
                height: "10px",
                borderRadius: "5px",
                background:
                  activeIdx === i ? "#b5894f" : "rgba(28,26,23,0.12)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
