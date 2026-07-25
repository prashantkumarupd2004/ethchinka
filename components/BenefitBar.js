/* ═══════════════════════════════════════════════════
   Benefit Bar — matches the reference screenshot exactly.
   4 items: Free Shipping | 7 Days Return | Premium Quality | Secure Payment
   Each has an icon + bold title + grey subtitle, separated by vertical dividers.
   ═══════════════════════════════════════════════════ */

/* ── SVG Icons (matching the screenshot line style) ── */

function TruckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      style={{ width: "22px", height: "22px" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <path d="M16 8h4l3 3v5h-7V8Z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      style={{ width: "22px", height: "22px" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 14 4 9l5-5" />
      <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
    </svg>
  );
}

function QualityIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      style={{ width: "22px", height: "22px" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      style={{ width: "22px", height: "22px" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

const items = [
  { icon: TruckIcon, title: "FREE SHIPPING", sub: "On orders above ₹999" },
  { icon: ReturnIcon, title: "7 DAYS RETURN", sub: "Hassle-free returns" },
  { icon: QualityIcon, title: "PREMIUM QUALITY", sub: "Finest quality assured" },
  { icon: LockIcon, title: "SECURE PAYMENT", sub: "100% secure payment" },
];

export default function BenefitBar() {
  return (
    <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "0 20px" }}>
      <div
        className="no-scrollbar"
        style={{
          display: "flex",
          overflowX: "auto",
        }}
      >
        {items.map(({ icon: Ic, title, sub }, i) => (
          <div
            key={title}
            style={{
              flex: "1 0 0%",
              minWidth: "200px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 24px",
              borderLeft: i > 0 ? "1px solid rgba(28,26,23,0.08)" : "none",
            }}
          >
            <span style={{ color: "rgba(28,26,23,0.6)", flexShrink: 0 }}>
              <Ic />
            </span>
            <span>
              <span
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "#1c1a17",
                  lineHeight: 1.3,
                }}
              >
                {title}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "12px",
                  color: "rgba(28,26,23,0.5)",
                  lineHeight: 1.4,
                  marginTop: "1px",
                }}
              >
                {sub}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
