"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { inr, discountPct } from "@/data/products";
import { useCart } from "@/components/CartContext";
import { useWishlist } from "@/components/WishlistContext";

/* ─── tiny star rating ─── */
const Stars = ({ n = 4.7, count = 284 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} viewBox="0 0 24 24" width="14" height="14"
          fill={s <= Math.round(n) ? "#b5894f" : "none"}
          stroke="#b5894f" strokeWidth="1.5">
          <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
        </svg>
      ))}
    </div>
    <span style={{ fontSize: "13px", fontWeight: 600, color: "#b5894f" }}>{n}</span>
    <span style={{ fontSize: "12px", color: "rgba(28,26,23,0.4)" }}>({count} reviews)</span>
  </div>
);

/* ─── 3D tilt image viewer ─── */
function ImageViewer({ images, name }) {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (e.pointerType === "touch") return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -8, y: dx * 8 });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Main 3D image */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => { setIsHovering(false); setTilt({ x: 0, y: 0 }); }}
        style={{
          position: "relative",
          aspectRatio: "4/5",
          borderRadius: "28px",
          overflow: "hidden",
          background: "linear-gradient(135deg, #f5f0ea, #ede5d8)",
          boxShadow: isHovering
            ? "0 40px 80px -20px rgba(28,26,23,0.25), 0 0 0 1px rgba(181,137,79,0.12)"
            : "0 20px 50px -15px rgba(28,26,23,0.15), 0 0 0 1px rgba(181,137,79,0.06)",
          transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovering ? 1.01 : 1})`,
          transition: isHovering ? "box-shadow 0.3s ease, transform 0.1s ease" : "all 0.5s cubic-bezier(0.25,0.1,0.25,1)",
          cursor: "crosshair",
        }}
      >
        <Image
          src={images[active]}
          alt={name}
          fill
          priority
          sizes="(max-width:1024px) 100vw, 50vw"
          style={{ objectFit: "cover", transition: "opacity 0.4s ease" }}
        />

        {/* Gloss overlay */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: `linear-gradient(${135 + tilt.y * 3}deg, rgba(255,255,255,${0.08 + tilt.y * 0.01}) 0%, transparent 60%)`,
          transition: "background 0.1s ease",
        }} />

        {/* 3D depth corners */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "3px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
          pointerEvents: "none",
        }} />
      </div>

      {/* Thumbnail strip */}
      <div style={{ display: "flex", gap: "10px" }}>
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              position: "relative",
              width: "72px",
              height: "90px",
              borderRadius: "14px",
              overflow: "hidden",
              border: active === i ? "2px solid #b5894f" : "2px solid rgba(28,26,23,0.08)",
              boxShadow: active === i ? "0 0 0 3px rgba(181,137,79,0.2), 0 8px 20px -8px rgba(28,26,23,0.15)" : "0 4px 12px -4px rgba(28,26,23,0.08)",
              transition: "all 0.3s ease",
              transform: active === i ? "scale(1.05)" : "scale(1)",
              cursor: "pointer",
              background: "#f5f0ea",
              flexShrink: 0,
            }}
          >
            <Image src={img} alt="" fill sizes="72px" style={{ objectFit: "cover" }} />
            {active === i && (
              <div style={{
                position: "absolute", inset: 0,
                background: "rgba(181,137,79,0.1)",
                pointerEvents: "none",
              }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── size button ─── */
function SizeBtn({ label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "52px", height: "52px",
        borderRadius: "14px",
        border: selected ? "2px solid #b5894f" : "2px solid rgba(28,26,23,0.1)",
        background: selected
          ? "linear-gradient(135deg, #1c1a17, #2e2820)"
          : "rgba(255,255,255,0.8)",
        color: selected ? "#fff" : "#1c1a17",
        fontSize: "13px",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
        transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
        boxShadow: selected
          ? "0 8px 20px -6px rgba(28,26,23,0.35), 0 0 0 3px rgba(181,137,79,0.2)"
          : "0 2px 8px -3px rgba(28,26,23,0.1)",
        transform: selected ? "translateY(-2px)" : "none",
      }}
    >
      {label}
    </button>
  );
}

/* ─── trust badge ─── */
function TrustBadge({ icon, text }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "10px",
      padding: "12px 16px",
      borderRadius: "14px",
      background: "rgba(245,240,234,0.7)",
      backdropFilter: "blur(8px)",
      border: "1px solid rgba(181,137,79,0.1)",
    }}>
      <span style={{ fontSize: "18px", flexShrink: 0 }}>{icon}</span>
      <span style={{ fontSize: "12px", color: "rgba(28,26,23,0.65)", fontWeight: 500 }}>{text}</span>
    </div>
  );
}

/* ─── color chip ─── */
const COLOR_MAP = {
  Saffron: "#b5894f", Ivory: "#f5f0e8", Sage: "#7a9e8a", Terracotta: "#c06a45",
  Olive: "#6b7c5a", Rust: "#bf5e3b", Blush: "#e8b4a0", "Warm Ivory": "#f0ebe0",
  Wine: "#7b2d42", Black: "#1c1a17", Charcoal: "#4a4a4a", Clay: "#b87b5a",
  Ecru: "#e8e0d0", Sky: "#87b5d4", Green: "#4a8a6a",
};

export default function ProductDetail({ product, related }) {
  const { addItem, setOpen } = useCart();
  const { addItem: addWish, removeItem: removeWish, items: wishItems } = useWishlist();
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [activeColor, setActiveColor] = useState(0);
  const [addedAnim, setAddedAnim] = useState(false);
  const off = discountPct(product);
  const isWished = wishItems?.some?.((w) => w.slug === product.slug);

  const handleAdd = () => {
    addItem(product, { size, qty });
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1800);
  };

  return (
    <div style={{ background: "#faf8f5", minHeight: "100vh" }}>

      {/* ── BREADCRUMB ── */}
      <div style={{
        maxWidth: "1360px", margin: "0 auto",
        padding: "20px 24px 0",
      }}>
        <nav style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "rgba(28,26,23,0.4)" }}>
          <Link href="/" style={{ color: "rgba(28,26,23,0.4)", textDecoration: "none", transition: "color 0.2s" }}>Home</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} style={{ color: "rgba(28,26,23,0.4)", textDecoration: "none" }}>{product.category}</Link>
          <span>/</span>
          <span style={{ color: "#1c1a17", fontWeight: 500 }}>{product.name}</span>
        </nav>
      </div>

      {/* ── MAIN GRID ── */}
      <div style={{
        maxWidth: "1360px", margin: "0 auto",
        padding: "28px 24px 60px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "60px",
        alignItems: "start",
      }}
        className="product-detail-grid"
      >
        {/* ══ LEFT: IMAGE GALLERY ══ */}
        <ImageViewer images={product.images} name={product.name} />

        {/* ══ RIGHT: PRODUCT INFO ══ */}
        <div className="lg:sticky lg:top-[100px]">

          {/* Category + Badge row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <span style={{
              fontSize: "11px", fontWeight: 600, letterSpacing: "0.22em",
              textTransform: "uppercase", color: "#b5894f",
            }}>
              {product.category} · {product.subcategory}
            </span>
            {product.badge && (
              <span style={{
                padding: "5px 14px", borderRadius: "50px",
                background: product.badge === "Bestseller" ? "#b5894f" : product.badge === "New" ? "#1c1a17" : "#c06a45",
                color: "#fff", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em",
                textTransform: "uppercase",
                boxShadow: "0 4px 14px -4px rgba(181,137,79,0.4)",
              }}>{product.badge}</span>
            )}
          </div>

          {/* Product name */}
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
            fontWeight: 500, lineHeight: 1.15,
            color: "#1c1a17", margin: "0 0 14px",
            letterSpacing: "-0.01em",
          }}>
            {product.name}
          </h1>

          {/* Stars */}
          <Stars />

          {/* Price block */}
          <div style={{
            marginTop: "20px", padding: "18px 20px",
            borderRadius: "18px",
            background: "linear-gradient(135deg, rgba(181,137,79,0.06), rgba(181,137,79,0.02))",
            border: "1px solid rgba(181,137,79,0.12)",
            display: "flex", alignItems: "center", gap: "16px",
          }}>
            <span style={{ fontSize: "2rem", fontWeight: 700, color: "#1c1a17", letterSpacing: "-0.02em" }}>
              {inr(product.price)}
            </span>
            {off > 0 && (
              <>
                <span style={{ fontSize: "15px", color: "rgba(28,26,23,0.35)", textDecoration: "line-through" }}>
                  {inr(product.mrp)}
                </span>
                <span style={{
                  padding: "5px 12px", borderRadius: "50px",
                  background: "linear-gradient(135deg, #c06a45, #b5894f)",
                  color: "#fff", fontSize: "11px", fontWeight: 700,
                  boxShadow: "0 4px 12px -3px rgba(192,106,69,0.4)",
                }}>
                  {off}% OFF
                </span>
              </>
            )}
          </div>
          <p style={{ fontSize: "11px", color: "rgba(28,26,23,0.4)", margin: "6px 0 0 4px" }}>
            Inclusive of all taxes · Free delivery above ₹999
          </p>

          {/* Description */}
          <p style={{
            marginTop: "20px", fontSize: "14px", lineHeight: 1.75,
            color: "rgba(28,26,23,0.6)", fontWeight: 400,
          }}>
            {product.desc}
          </p>

          {/* Colors */}
          <div style={{ marginTop: "24px" }}>
            <p style={{
              fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "#1c1a17", marginBottom: "12px",
            }}>
              Colour — <span style={{ color: "#b5894f", fontWeight: 600 }}>{product.colors[activeColor]}</span>
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {product.colors.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setActiveColor(i)}
                  title={c}
                  style={{
                    width: "28px", height: "28px",
                    borderRadius: "50%",
                    background: COLOR_MAP[c] || "#ccc",
                    border: activeColor === i ? "3px solid #1c1a17" : "2px solid rgba(28,26,23,0.15)",
                    boxShadow: activeColor === i
                      ? "0 0 0 3px rgba(181,137,79,0.35), 0 4px 12px rgba(0,0,0,0.15)"
                      : "0 2px 6px rgba(0,0,0,0.1)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    transform: activeColor === i ? "scale(1.2)" : "scale(1)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div style={{ marginTop: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
              <p style={{
                fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em",
                textTransform: "uppercase", color: "#1c1a17", margin: 0,
              }}>
                Size — <span style={{ color: "#b5894f" }}>{size}</span>
              </p>
              <button style={{
                fontSize: "11px", color: "#b5894f", background: "none", border: "none",
                cursor: "pointer", textDecoration: "underline", fontWeight: 500,
              }}>Size Guide</button>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {product.sizes.map((s) => (
                <SizeBtn key={s} label={s} selected={size === s} onClick={() => setSize(s)} />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div style={{ marginTop: "24px" }}>
            <p style={{
              fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "#1c1a17", marginBottom: "12px",
            }}>Quantity</p>
            <div style={{
              display: "inline-flex", alignItems: "center",
              borderRadius: "14px",
              border: "2px solid rgba(28,26,23,0.1)",
              background: "#fff",
              overflow: "hidden",
              boxShadow: "0 4px 14px -4px rgba(28,26,23,0.08)",
            }}>
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{
                  width: "48px", height: "48px", border: "none",
                  background: "none", cursor: "pointer",
                  fontSize: "18px", color: "#1c1a17",
                  transition: "background 0.2s",
                  display: "grid", placeItems: "center",
                }}
              >−</button>
              <span style={{
                width: "48px", textAlign: "center",
                fontSize: "15px", fontWeight: 700, color: "#1c1a17",
              }}>{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                style={{
                  width: "48px", height: "48px", border: "none",
                  background: "none", cursor: "pointer",
                  fontSize: "18px", color: "#1c1a17",
                  transition: "background 0.2s",
                  display: "grid", placeItems: "center",
                }}
              >+</button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div style={{ marginTop: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {/* Add to Bag */}
            <button
              onClick={handleAdd}
              style={{
                width: "100%", padding: "17px 32px",
                borderRadius: "16px",
                background: addedAnim
                  ? "linear-gradient(135deg, #2e7d32, #388e3c)"
                  : "linear-gradient(135deg, #1c1a17 0%, #2e2820 100%)",
                color: "#fff",
                fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase", border: "none", cursor: "pointer",
                boxShadow: addedAnim
                  ? "0 12px 32px -8px rgba(46,125,50,0.5)"
                  : "0 12px 32px -8px rgba(28,26,23,0.4)",
                transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
                transform: addedAnim ? "scale(0.98)" : "scale(1)",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
              }}
            >
              {addedAnim ? (
                <>✓ Added to Bag!</>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  Add to Bag
                </>
              )}
            </button>

            {/* Buy Now */}
            <button
              onClick={() => { addItem(product, { size, qty }); setOpen(true); }}
              style={{
                width: "100%", padding: "17px 32px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, rgba(181,137,79,0.12), rgba(181,137,79,0.06))",
                color: "#b5894f",
                fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em",
                textTransform: "uppercase",
                border: "2px solid rgba(181,137,79,0.3)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
              }}
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              Buy It Now
            </button>

            {/* Wishlist */}
            <button
              onClick={() => isWished ? removeWish?.(product.slug) : addWish?.(product)}
              style={{
                width: "100%", padding: "14px 32px",
                borderRadius: "16px",
                background: "transparent",
                color: isWished ? "#e74c3c" : "rgba(28,26,23,0.5)",
                fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em",
                textTransform: "uppercase",
                border: `1.5px solid ${isWished ? "rgba(231,76,60,0.3)" : "rgba(28,26,23,0.1)"}`,
                cursor: "pointer", transition: "all 0.3s ease",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              }}
            >
              <svg viewBox="0 0 24 24" width="16" height="16"
                fill={isWished ? "#e74c3c" : "none"}
                stroke={isWished ? "#e74c3c" : "currentColor"} strokeWidth="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {isWished ? "Wishlisted" : "Add to Wishlist"}
            </button>
          </div>

          {/* Trust badges */}
          <div style={{
            marginTop: "24px",
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px",
          }}>
            <TrustBadge icon="🚚" text="Free shipping above ₹999" />
            <TrustBadge icon="↩️" text="7-day hassle-free returns" />
            <TrustBadge icon="🔒" text="Secure checkout" />
            <TrustBadge icon="💳" text="Cash on delivery available" />
          </div>

          {/* Delivery estimate */}
          <div style={{
            marginTop: "16px", padding: "14px 18px",
            borderRadius: "14px",
            background: "rgba(255,255,255,0.8)",
            border: "1px solid rgba(28,26,23,0.06)",
            display: "flex", alignItems: "center", gap: "12px",
          }}>
            <span style={{ fontSize: "20px" }}>📦</span>
            <div>
              <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#1c1a17" }}>
                Estimated Delivery: <span style={{ color: "#2e7d32" }}>3–5 Business Days</span>
              </p>
              <p style={{ margin: "2px 0 0", fontSize: "11px", color: "rgba(28,26,23,0.45)" }}>
                Order before 2 PM for same-day dispatch
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── RELATED PRODUCTS ── */}
      {related.length > 0 && (
        <section style={{
          background: "#fff",
          borderTop: "1px solid rgba(28,26,23,0.06)",
          padding: "60px 0",
        }}>
          <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "0 24px" }}>
            {/* header */}
            <div style={{ marginBottom: "36px", textAlign: "center" }}>
              <p style={{
                fontSize: "11px", fontWeight: 600, letterSpacing: "0.25em",
                textTransform: "uppercase", color: "#b5894f", margin: "0 0 10px",
              }}>CURATED FOR YOU</p>
              <h2 style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                fontWeight: 500, color: "#1c1a17", margin: 0,
              }}>You May Also Love</h2>
            </div>

            {/* grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "24px",
            }}>
              {related.slice(0, 4).map((p) => (
                <Link
                  key={p.slug}
                  href={`/product/${p.slug}`}
                  style={{ textDecoration: "none", display: "block" }}
                >
                  <div style={{
                    borderRadius: "20px", overflow: "hidden",
                    background: "#f5f0ea",
                    boxShadow: "0 8px 24px -8px rgba(28,26,23,0.1)",
                    transition: "all 0.4s cubic-bezier(0.25,0.1,0.25,1)",
                  }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = "translateY(-6px)";
                      e.currentTarget.style.boxShadow = "0 24px 50px -12px rgba(28,26,23,0.2)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 8px 24px -8px rgba(28,26,23,0.1)";
                    }}
                  >
                    <div style={{ position: "relative", aspectRatio: "4/5" }}>
                      <Image src={p.images[0]} alt={p.name} fill sizes="280px" style={{ objectFit: "cover" }} />
                    </div>
                    <div style={{ padding: "16px" }}>
                      <p style={{ margin: "0 0 4px", fontSize: "13px", fontWeight: 600, color: "#1c1a17" }}>{p.name}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ fontSize: "14px", fontWeight: 700, color: "#b5894f" }}>{inr(p.price)}</span>
                        {p.mrp > p.price && (
                          <span style={{ fontSize: "12px", color: "rgba(28,26,23,0.35)", textDecoration: "line-through" }}>{inr(p.mrp)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RESPONSIVE STYLES ── */}
      <style>{`
        @media (max-width: 768px) {
          .product-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .product-detail-grid > div:last-child {
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
}
