"use client";

import Link from "next/link";

/*
 * Category cards — premium design with gradient overlays for readability
 * 4 equal rounded cards (DRESSES, KURTIS, TOPS, COLLECTIONS)
 * Bottom gradient ensures text is always crisp against any background image
 */

const categories = [
  {
    name: "DRESSES",
    href: "/shop?category=Dresses",
    image: "/images/cat-dresses.png",
    bgColor: "#e8e0d6",
  },
  {
    name: "KURTIS",
    href: "/shop?category=Kurtis",
    image: "/images/cat-kurtis.png",
    bgColor: "#e5ddd3",
  },
  {
    name: "TOPS",
    href: "/shop?category=Tops",
    image: "/images/cat-tops.png",
    bgColor: "#ddd8d0",
  },
  {
    name: "COLLECTIONS",
    href: "/shop",
    image: "/images/cat-collections.png",
    bgColor: "#e2dcd4",
  },
];

export default function CollectionNavigation() {
  return (
    <section
      style={{
        padding: "10px 20px 30px",
        maxWidth: "1360px",
        margin: "0 auto",
      }}
    >
      <div
        className="grid grid-cols-2 md:grid-cols-4"
        style={{ gap: "12px" }}
      >
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={cat.href}
            className="group"
            style={{
              display: "block",
              position: "relative",
              borderRadius: "16px",
              overflow: "hidden",
              background: cat.bgColor,
              aspectRatio: "0.85 / 1",
              textDecoration: "none",
              boxShadow: "0 4px 20px -6px rgba(28,26,23,0.1)",
              transition: "all 0.5s cubic-bezier(0.25,0.1,0.25,1)",
            }}
          >
            {/* product image */}
            <div style={{ position: "absolute", inset: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center center",
                }}
              />
            </div>

            {/* Dark gradient overlay — bottom for text readability */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(28,26,23,0) 40%, rgba(28,26,23,0.65) 100%)",
                pointerEvents: "none",
                zIndex: 1,
              }}
            />

            {/* text overlay — bottom left, over dark gradient */}
            <div
              style={{
                position: "absolute",
                bottom: "16px",
                left: "16px",
                zIndex: 2,
              }}
            >
              <p
                style={{
                  fontSize: "clamp(14px, 2.5vw, 17px)",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#fff",
                  margin: 0,
                  lineHeight: 1.2,
                  textShadow: "0 1px 4px rgba(0,0,0,0.15)",
                }}
              >
                {cat.name}
              </p>
              <div
                className="group-hover:gap-2"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  marginTop: "4px",
                  transition: "gap 0.3s ease",
                }}
              >
                <span
                  style={{
                    fontSize: "9px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  Explore Now
                </span>
                <svg
                  viewBox="0 0 24 24"
                  style={{
                    width: "10px",
                    height: "10px",
                    color: "rgba(255,255,255,0.85)",
                    transition: "transform 0.3s ease",
                  }}
                  className="group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
