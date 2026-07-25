"use client";

import { useState } from "react";

export default function VipOfferBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("ETHNICKA10");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1c1a17 0%, #2e2820 100%)",
        color: "#fff",
        borderTop: "1px solid rgba(181,137,79,0.3)",
        borderBottom: "1px solid rgba(181,137,79,0.3)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background subtle gold glow */}
      <div
        style={{
          position: "absolute",
          top: "-50%",
          left: "20%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(181,137,79,0.15), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Mobile layout: compact single row ── */}
      <div
        className="flex sm:hidden items-center justify-center gap-2"
        style={{ padding: "10px 16px" }}
      >
        <span style={{ fontSize: "14px", color: "#b5894f", flexShrink: 0 }}>✨</span>
        <p style={{ fontSize: "11px", margin: 0, color: "rgba(255,255,255,0.85)", textAlign: "center", lineHeight: 1.4 }}>
          Extra 10% Off — Use code{" "}
          <strong
            onClick={handleCopy}
            style={{
              color: "#b5894f",
              cursor: "pointer",
              textDecoration: "underline dotted",
              textUnderlineOffset: "2px",
            }}
          >
            {copied ? "COPIED ✓" : "ETHNICKA10"}
          </strong>
        </p>
      </div>

      {/* ── Desktop layout: full row ── */}
      <div
        className="hidden sm:flex items-center justify-between gap-4"
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "16px 24px",
        }}
      >
        {/* Left text */}
        <div className="flex items-center gap-3">
          <span style={{ fontSize: "18px", color: "#b5894f" }}>✨</span>
          <div>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                margin: 0,
                color: "#fff",
              }}
            >
              VIP Welcome Offer: Extra 10% Off Your First Order
            </p>
            <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.65)", margin: "2px 0 0" }}>
              Use code <strong style={{ color: "#b5894f" }}>ETHNICKA10</strong> at checkout • Free Express Delivery Included
            </p>
          </div>
        </div>

        {/* Right CTA button */}
        <button
          onClick={handleCopy}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 22px",
            borderRadius: "50px",
            background: copied ? "#2e7d32" : "#b5894f",
            color: "#fff",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            border: "none",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 16px -4px rgba(181,137,79,0.4)",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {copied ? "CODE COPIED! ✓" : "COPY CODE: ETHNICKA10"}
        </button>
      </div>
    </div>
  );
}
