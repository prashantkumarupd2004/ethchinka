const items = [
  "Complimentary shipping over ₹2,499",
  "7-day returns",
  "Handcrafted in India",
  "New season · Muse SS2",
];

export default function Marquee() {
  return (
    <div className="border-y border-ink/10 bg-cream">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-10 gap-y-2 py-5 text-center">
        {items.map((t, i) => (
          <span
            key={i}
            className="text-[11px] uppercase tracking-[0.25em] text-mocha"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
