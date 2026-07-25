import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { shopCategories, catImg } from "@/data/products";

export default function ShopByCategory() {
  return (
    <section className="wrap py-20">
      <Reveal>
        <SectionHeader eyebrow="Shop by category" title="Find your fit" center />
      </Reveal>

      <div className="grid grid-cols-2 gap-3 md:auto-rows-[300px] md:grid-cols-4 md:gap-4">
        {shopCategories.map((c, idx) => (
          <Reveal
            key={c.name}
            delay={idx * 70}
            className={c.size === "wide" ? "md:col-span-2" : ""}
          >
            <Link
              href={c.href}
              className="group relative block h-full overflow-hidden rounded-[1.5rem] bg-[#ece6df]"
            >
              <div className="relative h-full min-h-[210px] w-full">
                <Image
                  src={catImg(c.img, c.size === "wide" ? 1200 : 700, 900)}
                  alt={c.name}
                  fill
                  sizes="(max-width:768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                {/* overlay wash deepens on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent transition-opacity duration-500 group-hover:from-ink/65" />

                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-6 text-center">
                  <span className="font-serif text-xl tracking-wide text-white md:text-2xl">
                    {c.name}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/90 transition-all duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    Shop Now
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="4" y1="12" x2="20" y2="12" />
                      <polyline points="14 6 20 12 14 18" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
