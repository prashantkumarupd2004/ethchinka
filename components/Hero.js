"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════════════════
   SLIDE DATA
   ═══════════════════════════════════════════════════════ */
const slides = [
  {
    id: 1,
    eyebrow: "NEW COLLECTION",
    titleLine1: "Where Elegance",
    titleLine2: "Meets",
    titleAccent: "You",
    description:
      "Discover premium styles crafted for the modern woman. Effortless. Timeless. You.",
    primaryBtn: { text: "SHOP NOW", href: "/shop" },
    secondaryBtn: { text: "EXPLORE COLLECTION", href: "/shop" },
    image: "/images/hero/slide-1.png",
    product: {
      name: "FLORAL ORGANZA SET",
      price: "₹2,299",
      thumb: "/images/hero/slide-1.png",
      href: "/shop",
    },
  },
  {
    id: 2,
    eyebrow: "THE SUMMER EDIT",
    titleLine1: "Made for",
    titleLine2: "",
    titleAccent: "Every Moment",
    description:
      "Discover effortless silhouettes designed to move with your style and celebrate every occasion.",
    primaryBtn: { text: "SHOP SUMMER EDIT", href: "/shop?tag=summer" },
    secondaryBtn: { text: "EXPLORE NOW", href: "/shop" },
    image: "/images/hero/slide-2.png",
    product: {
      name: "SAGE KURTA SET",
      price: "₹2,890",
      thumb: "/images/hero/slide-2.png",
      href: "/shop",
    },
  },
  {
    id: 3,
    eyebrow: "TIMELESS ESSENTIALS",
    titleLine1: "Your Style.",
    titleLine2: "",
    titleAccent: "Your Story.",
    description:
      "Timeless designs, refined details, and effortless elegance crafted for the modern woman.",
    primaryBtn: { text: "DISCOVER COLLECTION", href: "/shop" },
    secondaryBtn: { text: "SHOP NOW", href: "/shop" },
    image: "/images/hero/slide-3.png",
    product: {
      name: "TERRACOTTA ANARKALI",
      price: "₹3,490",
      thumb: "/images/hero/slide-3.png",
      href: "/shop",
    },
  },
  {
    id: 4,
    eyebrow: "FESTIVE COLLECTION",
    titleLine1: "Celebrate in",
    titleLine2: "",
    titleAccent: "Luxury",
    description:
      "Statement silhouettes and exquisite details made for your most unforgettable moments.",
    primaryBtn: { text: "SHOP FESTIVE", href: "/shop?tag=festive" },
    secondaryBtn: { text: "EXPLORE COLLECTION", href: "/shop" },
    image: "/images/hero/slide-4.png",
    product: {
      name: "ROYAL LEHENGA SET",
      price: "₹5,999",
      thumb: "/images/hero/slide-4.png",
      href: "/shop",
    },
  },
];

/* ═══════════════════════════════════════════════════════
   FRAMER MOTION VARIANTS
   ═══════════════════════════════════════════════════════ */
const imageVariants = {
  enter: { opacity: 0, scale: 1.05 },
  center: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: {
    opacity: 0,
    scale: 1.02,
    transition: { duration: 0.8, ease: "easeInOut" },
  },
};

const textContainerVariants = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.4 },
  },
};

const textItemVariants = {
  enter: { opacity: 0, y: 30 },
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: { opacity: 0, y: -15, transition: { duration: 0.3 } },
};

const productCardVariants = {
  enter: { opacity: 0, y: 30, scale: 0.95 },
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, delay: 0.8, ease: "easeOut" },
  },
  exit: { opacity: 0, y: 20, transition: { duration: 0.3 } },
};

/* ═══════════════════════════════════════════════════════
   FLOATING PRODUCT CARD
   ═══════════════════════════════════════════════════════ */
function FloatingProductCard({ product }) {
  return (
    <motion.div
      variants={productCardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      className="hidden md:flex"
      style={{
        position: "absolute",
        bottom: "80px",
        right: "5%",
        zIndex: 20,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRadius: "20px",
        padding: "14px 20px 14px 14px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        boxShadow:
          "0 20px 50px -15px rgba(28,26,23,0.15), 0 0 0 1px rgba(181,137,79,0.08)",
        animation: "floatCard 4s ease-in-out infinite",
        cursor: "pointer",
        minWidth: "260px",
      }}
    >
      {/* thumbnail */}
      <div
        style={{
          width: "65px",
          height: "80px",
          borderRadius: "12px",
          overflow: "hidden",
          flexShrink: 0,
          background: "#f5f0ea",
        }}
      >
        <Image
          src={product.thumb}
          alt={product.name}
          width={65}
          height={80}
          style={{ objectFit: "cover", width: "100%", height: "100%" }}
        />
      </div>

      {/* info */}
      <div>
        <p
          style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#1c1a17",
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          {product.name}
        </p>
        <p
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: "#1c1a17",
            margin: "4px 0 6px",
            fontFamily: "var(--font-playfair), Georgia, serif",
          }}
        >
          {product.price}
        </p>
        <Link
          href={product.href}
          style={{
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#b5894f",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          SHOP NOW
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   SLIDER ARROW BUTTONS
   ═══════════════════════════════════════════════════════ */
function ArrowBtn({ direction, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="hero-arrow-btn"
      style={{
        position: "absolute",
        top: "50%",
        transform: "translateY(-50%)",
        [direction === "prev" ? "left" : "right"]: "10px",
        zIndex: 30,
        width: "clamp(36px, 5vw, 52px)",
        height: "clamp(36px, 5vw, 52px)",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.88)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(28,26,23,0.06)",
        boxShadow: "0 8px 24px -8px rgba(28,26,23,0.12)",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        color: "#1c1a17",
        transition: "all 0.3s ease",
      }}
    >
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
   PAGINATION DOTS
   ═══════════════════════════════════════════════════════ */
function Pagination({ total, active, onDotClick }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 30,
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onDotClick(i)}
          aria-label={`Go to slide ${i + 1}`}
          style={{
            width: active === i ? "22px" : "8px",
            height: "8px",
            borderRadius: "4px",
            background: active === i ? "#fff" : "rgba(255,255,255,0.4)",
            border: "none",
            cursor: "pointer",
            transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
            padding: 0,
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN HERO SLIDER COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function Hero() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const touchStartX = useRef(0);

  const slide = slides[active];

  /* ── autoplay ── */
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, active]);

  /* ── keyboard navigation ── */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") goTo((active - 1 + slides.length) % slides.length);
      if (e.key === "ArrowRight") goTo((active + 1) % slides.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [active]);

  /* ── parallax mouse tracking (desktop only) ── */
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    const handleMouse = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x, y });
    };
    const el = heroRef.current;
    if (el) el.addEventListener("mousemove", handleMouse);
    return () => { if (el) el.removeEventListener("mousemove", handleMouse); };
  }, []);

  const goTo = useCallback((idx) => {
    setActive(idx);
  }, []);

  const goPrev = () => goTo((active - 1 + slides.length) % slides.length);
  const goNext = () => goTo((active + 1) % slides.length);

  const touchStartY = useRef(0);

  /* ── touch swipe ── */
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e) => {
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    const diffY = touchStartY.current - e.changedTouches[0].clientY;
    // Only swipe if horizontal swipe distance is greater than vertical movement
    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
      diffX > 0 ? goNext() : goPrev();
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden"
      style={{ background: "#FAF8F4" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* ═══ HERO CONTAINER ═══ */}
      <div
        className="relative w-full"
        style={{
          height: "clamp(480px, 85vh, 800px)",
        }}
      >
        {/* ── Background image with parallax ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${active}`}
            variants={imageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
            style={{
              transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -5}px)`,
              transition: "transform 0.3s ease-out",
            }}
          >
            <Image
              src={slide.image}
              alt={slide.titleLine1}
              fill
              priority={active === 0}
              sizes="100vw"
              className="object-cover"
              style={{
                objectPosition: "center top",
              }}
              quality={90}
            />
          </motion.div>
        </AnimatePresence>

        {/* ── Dark gradient overlay for text readability ── */}
        <div
          className="absolute inset-0 z-[5] pointer-events-none"
          style={{
            background: "linear-gradient(90deg, rgba(28,26,23,0.55) 0%, rgba(28,26,23,0.25) 40%, transparent 70%)",
          }}
        />
        {/* Bottom gradient for pagination dots */}
        <div
          className="absolute inset-x-0 bottom-0 z-[5] pointer-events-none"
          style={{
            height: "100px",
            background: "linear-gradient(180deg, transparent, rgba(28,26,23,0.3))",
          }}
        />

        {/* ── Text content ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${active}`}
            variants={textContainerVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 z-10 flex items-center"
            style={{
              paddingTop: "clamp(70px, 12vw, 120px)",
              transform: `translate(${mousePos.x * 6}px, ${mousePos.y * 4}px)`,
              transition: "transform 0.3s ease-out",
            }}
          >
            <div className="w-full px-5 sm:px-10 lg:px-16 xl:px-20">
              {/* center on mobile, left on desktop */}
              <div
                className="mx-auto sm:mx-0"
                style={{ maxWidth: "480px", textAlign: "left" }}
              >
                {/* eyebrow label */}
                <motion.div
                  variants={textItemVariants}
                  className="flex items-center"
                  style={{ gap: "10px", marginBottom: "14px" }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#d4a96a",
                    }}
                  >
                    {slide.eyebrow}
                  </span>
                  <span
                    style={{
                      display: "inline-block",
                      width: "30px",
                      height: "1.5px",
                      background: "#d4a96a",
                      flexShrink: 0,
                    }}
                  />
                </motion.div>

                {/* main heading */}
                <motion.h1
                  variants={textItemVariants}
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontSize: "clamp(1.9rem, 6vw, 3.8rem)",
                    fontWeight: 500,
                    lineHeight: 1.1,
                    letterSpacing: "-0.01em",
                    color: "#fff",
                    margin: 0,
                    textShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  }}
                >
                  {slide.titleLine1}
                  {slide.titleLine2 && (
                    <>
                      <br />
                      {slide.titleLine2}{" "}
                    </>
                  )}
                  {!slide.titleLine2 && " "}
                  <span style={{ fontStyle: "italic", color: "#d4a96a" }}>
                    {slide.titleAccent}
                  </span>
                </motion.h1>

                {/* description — hidden on very small screens */}
                <motion.p
                  variants={textItemVariants}
                  className="hidden xs:block"
                  style={{
                    marginTop: "14px",
                    fontSize: "clamp(12px, 2vw, 14px)",
                    lineHeight: 1.7,
                    color: "rgba(255,255,255,0.75)",
                    maxWidth: "340px",
                    fontWeight: 400,
                    display: "block",
                  }}
                >
                  {slide.description}
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                  variants={textItemVariants}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "22px",
                  }}
                >
                  {/* primary button */}
                  <Link
                    href={slide.primaryBtn.href}
                    className="hero-btn-primary"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "12px 24px",
                      background: "#fff",
                      color: "#1c1a17",
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      borderRadius: "50px",
                      border: "none",
                      transition: "all 0.3s ease",
                      whiteSpace: "nowrap",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                    }}
                  >
                    {slide.primaryBtn.text}
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>

                  {/* secondary button — hidden on mobile to save space */}
                  <Link
                    href={slide.secondaryBtn.href}
                    className="hero-btn-secondary hidden sm:inline-flex"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "12px 22px",
                      background: "rgba(255,255,255,0.12)",
                      backdropFilter: "blur(8px)",
                      color: "#fff",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      borderRadius: "50px",
                      border: "1px solid rgba(255,255,255,0.35)",
                      transition: "all 0.3s ease",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {slide.secondaryBtn.text}
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Floating product card ── */}
        <AnimatePresence mode="wait">
          <FloatingProductCard key={`card-${active}`} product={slide.product} />
        </AnimatePresence>

        {/* ── Slider arrows ── */}
        <ArrowBtn direction="prev" onClick={goPrev} />
        <ArrowBtn direction="next" onClick={goNext} />

        {/* ── Pagination dots ── */}
        <Pagination
          total={slides.length}
          active={active}
          onDotClick={goTo}
        />
      </div>

      {/* ═══ BENEFIT BAR ═══ */}
      <BenefitBar />
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   BENEFIT BAR (inline to keep single component)
   ═══════════════════════════════════════════════════════ */
function BenefitBar() {
  const items = [
    {
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="15" height="13" rx="1" />
          <path d="M16 8h4l3 3v5h-7V8Z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
      title: "FREE SHIPPING",
      sub: "On orders above ₹999",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10" />
          <polyline points="1 20 1 14 7 14" />
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
      ),
      title: "7 DAYS RETURN",
      sub: "Hassle-free returns",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
        </svg>
      ),
      title: "PREMIUM QUALITY",
      sub: "Finest quality assured",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
      title: "SECURE PAYMENT",
      sub: "100% secure payment",
    },
  ];

  return (
    <div
      style={{
        background: "#fff",
        borderTop: "1px solid rgba(28,26,23,0.06)",
        borderBottom: "1px solid rgba(28,26,23,0.06)",
      }}
    >
      <div
        className="grid grid-cols-2 md:grid-cols-4"
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "20px 24px",
          gap: "16px",
        }}
      >
        {items.map((item) => (
          <div
            key={item.title}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div style={{ color: "rgba(28,26,23,0.45)", flexShrink: 0 }}>
              {item.icon}
            </div>
            <div>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  color: "#1c1a17",
                  margin: 0,
                  lineHeight: 1.3,
                }}
              >
                {item.title}
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "rgba(28,26,23,0.45)",
                  margin: "2px 0 0",
                  lineHeight: 1.3,
                }}
              >
                {item.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
