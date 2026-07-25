"use client";

import { useState, useEffect } from "react";

/**
 * Premium announcement bar matching the reference screenshot.
 * Desktop: 3 messages evenly spread (left | center | right)
 * Mobile: single message auto-rotating with fade animation
 */

const messages = [
  {
    icon: "truck",
    text: "FREE SHIPPING ON ORDERS ABOVE ₹999",
    bold: false,
  },
  {
    icon: "sparkle",
    text: "UP TO 50% OFF",
    suffix: " – SUMMER COLLECTION",
    bold: true,
  },
  {
    icon: "refresh",
    text: "EASY 7 DAYS RETURNS & EXCHANGE",
    bold: false,
  },
];

/* ── tiny inline SVG icons ── */
function TruckSvg() {
  return (
    <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <path d="M16 8h4l3 3v5h-7V8Z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function SparkleSvg() {
  return (
    <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px" }} fill="none" stroke="#b5894f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />
    </svg>
  );
}

function RefreshSvg() {
  return (
    <svg viewBox="0 0 24 24" style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}

const iconMap = { truck: TruckSvg, sparkle: SparkleSvg, refresh: RefreshSvg };

function MessageItem({ msg }) {
  const Icon = iconMap[msg.icon];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "7px",
        fontSize: "11px",
        letterSpacing: "0.04em",
        color: "#3a3733",
        whiteSpace: "nowrap",
      }}
    >
      <Icon />
      {msg.bold ? (
        <>
          <strong style={{ fontWeight: 700, color: "#1c1a17" }}>{msg.text}</strong>
          <span>{msg.suffix}</span>
        </>
      ) : (
        <span>{msg.text}</span>
      )}
    </span>
  );
}

export default function AnnouncementBar() {
  const [mobileIdx, setMobileIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setMobileIdx((i) => (i + 1) % messages.length);
        setFade(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        background: "#faf8f5",
        borderBottom: "1px solid rgba(28,26,23,0.06)",
      }}
    >
      {/* ── Desktop: 3 equal columns ── */}
      <div
        className="hidden sm:grid"
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "center",
          height: "38px",
          padding: "0 20px",
        }}
      >
        <div style={{ justifySelf: "start" }}>
          <MessageItem msg={messages[0]} />
        </div>
        <div style={{ justifySelf: "center" }}>
          <MessageItem msg={messages[1]} />
        </div>
        <div style={{ justifySelf: "end" }}>
          <MessageItem msg={messages[2]} />
        </div>
      </div>

      {/* ── Mobile: auto-rotating single message ── */}
      <div
        className="flex sm:hidden"
        style={{
          justifyContent: "center",
          alignItems: "center",
          height: "36px",
          padding: "0 16px",
          transition: "opacity 0.3s ease",
          opacity: fade ? 1 : 0,
        }}
      >
        <MessageItem msg={messages[mobileIdx]} />
      </div>
    </div>
  );
}
