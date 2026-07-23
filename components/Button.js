import Link from "next/link";

/**
 * Reusable premium CTA button.
 * variant: "primary" (champagne fill) | "secondary" (outline)
 * Renders a Link when `href` is given, otherwise a <button>.
 */
export default function Button({
  children,
  href,
  variant = "primary",
  arrow = true,
  className = "",
  ...rest
}) {
  const base =
    "group inline-flex items-center justify-center gap-3 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-500";
  const styles =
    variant === "primary"
      ? "bg-bronze text-white hover:bg-charcoal"
      : "border border-charcoal/40 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory";

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="4" y1="12" x2="20" y2="12" />
          <polyline points="14 6 20 12 14 18" />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${base} ${styles} ${className}`} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button className={`${base} ${styles} ${className}`} {...rest}>
      {content}
    </button>
  );
}
