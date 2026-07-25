"use client";

const trustItems = [
  {
    icon: "🌸",
    title: "100% Artisanal Handloom",
    desc: "Crafted by master weavers across India",
  },
  {
    icon: "💎",
    title: "100,000+ Happy Women",
    desc: "Loved for fit, elegance & finish",
  },
  {
    icon: "🚀",
    title: "Express Worldwide Shipping",
    desc: "Dispatch within 24 hours guaranteed",
  },
  {
    icon: "🔄",
    title: "7 Days Easy Returns",
    desc: "Hassle-free doorstep pickup & exchange",
  },
];

export default function TrustBadges() {
  return (
    <section
      style={{
        background: "#fff",
        borderTop: "1px solid rgba(28,26,23,0.06)",
        borderBottom: "1px solid rgba(28,26,23,0.06)",
        padding: "40px 0",
      }}
    >
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {trustItems.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-4 p-4 rounded-2xl"
            style={{
              background: "#FAF8F4",
              border: "1px solid rgba(181,137,79,0.1)",
            }}
          >
            <span style={{ fontSize: "28px" }}>{item.icon}</span>
            <div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  color: "#1c1a17",
                  margin: 0,
                }}
              >
                {item.title}
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "rgba(28,26,23,0.5)",
                  margin: "3px 0 0",
                }}
              >
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
