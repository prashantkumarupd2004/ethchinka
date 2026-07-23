import Link from "next/link";

// Premium section header. `emphasis` renders the first word in italic serif
// (e.g. *Festive* Collection); a rounded "Discover More" pill sits on the right.
export default function SectionHeader({
  eyebrow,
  title,
  emphasis,
  href,
  linkLabel = "Discover More",
  center = false,
}) {
  const Title = () =>
    emphasis ? (
      <h2 className="font-serif text-3xl font-normal tracking-tight text-ink md:text-[2.5rem]">
        <span className="italic">{emphasis}</span> {title}
      </h2>
    ) : (
      <h2 className="text-2xl font-bold tracking-tight text-ink md:text-[2rem]">
        {title}
      </h2>
    );

  if (center) {
    return (
      <div className="mb-12 flex flex-col items-center gap-3 text-center">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Title />
        {href && (
          <Link href={href} className="btn-pill mt-2">
            {linkLabel}
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="mb-9 flex items-center justify-between gap-6">
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <Title />
      </div>
      {href && (
        <Link href={href} className="btn-pill hidden shrink-0 sm:inline-flex">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
