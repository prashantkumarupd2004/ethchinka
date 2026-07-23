import Image from "next/image";
import Link from "next/link";
import { IMAGE_POOL, TONE } from "@/data/products";

const HANDLE = "@aaravaa";
const IG = "#"; // replace with your Instagram profile URL

// 8 reel-style posts (swap the pool ids / captions for real posts later)
const posts = [
  { id: IMAGE_POOL[0], caption: "This weather, this kurti" },
  { id: IMAGE_POOL[3], caption: "Customised co-ord set" },
  { id: IMAGE_POOL[2], caption: "The monsoon edit" },
  { id: IMAGE_POOL[5], caption: "Dropping soon" },
  { id: IMAGE_POOL[1], caption: "Pretty in pink" },
  { id: IMAGE_POOL[4], caption: "New season muse" },
  { id: IMAGE_POOL[7], caption: "Packing your orders" },
  { id: IMAGE_POOL[9], caption: "Behind the seams" },
];

function IgIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function InstagramSection() {
  const src = (id) => `https://images.unsplash.com/photo-${id}?${TONE}&w=600&h=800`;
  const ribbon = Array.from({ length: 8 }).flatMap(() => ["With Love", "•", HANDLE, "•"]);

  return (
    <section className="bg-ivory pt-20">
      <div className="mb-10 text-center">
        <p className="text-[11px] uppercase tracking-[0.35em] text-bronze">Follow {HANDLE}</p>
        <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-charcoal md:text-[2.5rem]">
          Latest on Instagram
        </h2>
      </div>

      {/* full-bleed reel row */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-1.5 md:gap-2 md:px-2">
        {posts.map((p, i) => (
          <Link
            key={i}
            href={IG}
            aria-label={`Instagram post: ${p.caption}`}
            className="group relative aspect-[9/15] w-[46%] flex-shrink-0 overflow-hidden rounded-lg bg-[#ece6df] sm:w-[30%] md:w-auto md:flex-1"
          >
            <Image
              src={src(p.id)}
              alt={p.caption}
              fill
              sizes="(max-width:768px) 46vw, 13vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* hover overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-charcoal/0 text-ivory opacity-0 transition-all duration-500 group-hover:bg-charcoal/45 group-hover:opacity-100">
              <IgIcon className="h-7 w-7" />
              <span className="px-3 text-center text-[11px] uppercase tracking-[0.15em]">
                {p.caption}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* scrolling ribbon */}
      <div className="mt-1.5 overflow-hidden bg-charcoal py-3 md:mt-2">
        <div className="flex w-max animate-marquee gap-6 whitespace-nowrap">
          {[...ribbon, ...ribbon].map((t, i) => (
            <span
              key={i}
              className={`flex items-center gap-2 text-[12px] uppercase tracking-[0.25em] ${
                t === "•" ? "text-bronze" : "text-ivory/90"
              }`}
            >
              {t === "With Love" && (
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-bronze" fill="currentColor" aria-hidden="true">
                  <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 3 5 6.5 5 8.5 5 10 6 12 8c2-2 3.5-3 5.5-3C21 5 23.5 8.5 21.5 12.5 19 16.65 12 21 12 21Z" />
                </svg>
              )}
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
