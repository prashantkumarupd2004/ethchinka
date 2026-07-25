"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/components/CartContext";

const lookItems = [
  {
    id: 1,
    name: "Handcrafted Zari Dupatta",
    price: 1890,
    top: "22%",
    left: "62%",
    image: "/images/hero/slide-1.png",
    slug: "floral-organza-set",
  },
  {
    id: 2,
    name: "Saffron Anarkali Kurti",
    price: 2490,
    top: "48%",
    left: "46%",
    image: "/images/trending/saffron-anarkali.png",
    slug: "saffron-anarkali-kurti",
  },
  {
    id: 3,
    name: "Kundan Statement Earrings",
    price: 1290,
    top: "16%",
    left: "48%",
    image: "/images/hero/slide-3.png",
    slug: "terracotta-anarkali-dress",
  },
];

export default function ShopTheLook() {
  const [activeItem, setActiveItem] = useState(lookItems[1]);
  const { addItem } = useCart();

  return (
    <section
      style={{
        padding: "80px 0",
        background: "#FAF8F4",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p
            style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#b5894f",
              margin: "0 0 10px",
            }}
          >
            INTERACTIVE LOOKBOOK
          </p>
          <h2
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 500,
              color: "#1c1a17",
              margin: 0,
            }}
          >
            Shop The <span style={{ fontStyle: "italic", color: "#b5894f" }}>Look</span>
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "rgba(28,26,23,0.5)",
              marginTop: "8px",
            }}
          >
            Hover or tap on glowing pins to discover exact outfit pieces
          </p>
        </div>

        {/* Main Editorial Container */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          style={{
            background: "#fff",
            borderRadius: "28px",
            padding: "24px",
            boxShadow: "0 20px 60px -20px rgba(28,26,23,0.08)",
          }}
        >
          {/* Left: Interactive Editorial Image with Hotspots */}
          <div
            className="lg:col-span-8"
            style={{
              position: "relative",
              height: "520px",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero/slide-1.png"
              alt="Editorial look"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />

            {/* Glowing Hotspot Pins */}
            {lookItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveItem(item)}
                onMouseEnter={() => setActiveItem(item)}
                style={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: activeItem?.id === item.id ? "#b5894f" : "#1c1a17",
                  color: "#fff",
                  border: "3px solid #fff",
                  boxShadow: "0 0 20px rgba(181,137,79,0.8)",
                  cursor: "pointer",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "14px",
                  fontWeight: 700,
                  transform: "translate(-50%, -50%)",
                  transition: "all 0.3s ease",
                  zIndex: 10,
                }}
                className="hover:scale-125"
                aria-label={`Inspect ${item.name}`}
              >
                +
              </button>
            ))}
          </div>

          {/* Right: Active Item Details Panel */}
          <div className="lg:col-span-4" style={{ padding: "16px" }}>
            <AnimatePresence mode="wait">
              {activeItem && (
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    background: "#FAF8F4",
                    borderRadius: "20px",
                    padding: "24px",
                    border: "1px solid rgba(181,137,79,0.15)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#b5894f",
                      margin: 0,
                    }}
                  >
                    FEATURED PIECE
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      fontSize: "22px",
                      fontWeight: 600,
                      color: "#1c1a17",
                      margin: "8px 0 12px",
                    }}
                  >
                    {activeItem.name}
                  </h3>

                  <p
                    style={{
                      fontSize: "24px",
                      fontWeight: 700,
                      color: "#1c1a17",
                      margin: "0 0 20px",
                    }}
                  >
                    ₹{activeItem.price.toLocaleString()}
                  </p>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() =>
                        addItem(
                          {
                            slug: activeItem.slug,
                            name: activeItem.name,
                            price: activeItem.price,
                            images: [activeItem.image],
                            sizes: ["S", "M", "L"],
                          },
                          { size: "M" }
                        )
                      }
                      style={{
                        width: "100%",
                        padding: "14px",
                        borderRadius: "50px",
                        background: "#1c1a17",
                        color: "#fff",
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        border: "none",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                      }}
                      className="hover:bg-[#b5894f]"
                    >
                      ADD PIECE TO BAG →
                    </button>

                    <Link
                      href={`/product/${activeItem.slug}`}
                      style={{
                        textAlign: "center",
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "rgba(28,26,23,0.6)",
                        textDecoration: "none",
                      }}
                    >
                      View Full Details
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
