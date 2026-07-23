function Leaf() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6" />
    </svg>
  );
}
function Needle() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 20 6-6" />
      <path d="M14 8 20 2" />
      <circle cx="12" cy="12" r="1.2" />
      <path d="M18 6a2.5 2.5 0 0 0 0-3.5" />
    </svg>
  );
}
function Box() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m21 8-9-5-9 5v8l9 5 9-5Z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </svg>
  );
}
function Exchange() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h14l-3-3M21 16H7l3 3" />
    </svg>
  );
}
function Shield() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z" />
      <path d="m9.5 12 1.8 1.8L15 10" />
    </svg>
  );
}

const items = [
  { icon: Leaf, title: "Premium", sub: "Fabrics" },
  { icon: Needle, title: "Exquisite", sub: "Craftsmanship" },
  { icon: Box, title: "Complimentary", sub: "Shipping" },
  { icon: Exchange, title: "Easy Returns", sub: "& Exchange" },
  { icon: Shield, title: "Secure", sub: "Payments" },
];

export default function BenefitBar() {
  return (
    <div className="hero-fade mx-auto w-full max-w-wrap px-5 sm:px-8 lg:px-12" style={{ animationDelay: "1.1s" }}>
      <ul className="no-scrollbar flex snap-x gap-0 overflow-x-auto rounded-sm border border-white/50 bg-ivory/70 shadow-[0_20px_50px_-30px_rgba(28,26,23,0.5)] backdrop-blur-md">
        {items.map(({ icon: Ic, title, sub }, i) => (
          <li
            key={title}
            className={`flex min-w-[46%] flex-1 snap-start items-center gap-3 px-5 py-4 sm:min-w-0 ${
              i > 0 ? "border-l border-charcoal/10" : ""
            }`}
          >
            <span className="text-bronze">
              <Ic />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                {title}
              </span>
              <span className="block text-[11px] uppercase tracking-[0.12em] text-charcoal/60">
                {sub}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
