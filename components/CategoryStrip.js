import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import Tilt3D from "@/components/Tilt3D";

const cats = [
  { name: "Kurtis", href: "/shop?category=Kurtis", img: "1490481651871-ab68de25d43d" },
  { name: "Dresses", href: "/shop?category=Dresses", img: "1539008835657-9e8e9680c956" },
  { name: "Sets", href: "/shop?category=Sets", img: "1485462537746-965f33f7f6a7" },
  { name: "Tops", href: "/shop?category=Tops", img: "1503342217505-b0a15ec3261c" },
];

export default function CategoryStrip() {
  return (
    <section className="wrap py-20">
      <Reveal>
        <SectionHeader eyebrow="Shop by category" title="Find your fit" center />
      </Reveal>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {cats.map((c, idx) => (
          <Reveal key={c.name} delay={idx * 80}>
            <Link href={c.href} className="group block">
              <Tilt3D max={6} innerClassName="rounded-[1.5rem] shadow-luxe">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#ece6df]">
                <Image
                  src={`https://images.unsplash.com/photo-${c.img}?auto=format&fit=crop&sat=-16&w=600&h=750&q=85`}
                  alt={c.name}
                  fill
                  sizes="25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                {/* label pinned inside the curved card */}
                <span className="absolute inset-x-0 bottom-5 text-center text-[13px] font-medium uppercase tracking-[0.18em] text-white drop-shadow">
                  {c.name}
                </span>
                {/* hover CTA */}
                <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 transition-all duration-500 group-hover:bottom-14 group-hover:opacity-100">
                  <span className="rounded-full bg-white px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-ink">
                    Shop now
                  </span>
                </div>
              </div>
              </Tilt3D>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
