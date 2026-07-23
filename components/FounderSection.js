import Image from "next/image";
import Reveal from "@/components/Reveal";

// Premium "A word from our founder" section. Edit FOUNDER below to personalise.
const FOUNDER = {
  eyebrow: "A Word From Our Founder",
  // The image can be swapped for a real portrait at /public/images/founder.jpg
  image:
    "https://images.unsplash.com/photo-1597897569252-9df44c7de0db?auto=format&fit=crop&w=1100&h=1400&q=90",
  imageAlt: "Portrait of the founder of Aaravaa",
  message:
    "Aaravaa began with a simple belief — that the clothes we wear should carry meaning, not just a moment. Every piece we create is a quiet conversation between heritage and the woman of today: hand-finished, considered, and made to be lived in. This is craft as devotion, and it is my privilege to share it with you.",
  name: "Ananya Rao",
  role: "Founder & Creative Director",
};

export default function FounderSection() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto grid w-full max-w-[1360px] items-stretch gap-0 md:grid-cols-2">
        {/* portrait */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-auto md:h-full md:min-h-[560px]">
            <Image
              src={FOUNDER.image}
              alt={FOUNDER.imageAlt}
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 to-transparent" />
          </div>
        </Reveal>

        {/* message */}
        <Reveal delay={120} className="flex items-center">
          <div className="mx-auto max-w-xl px-6 py-16 sm:px-12 lg:px-16">
            <p className="text-[11px] uppercase tracking-[0.35em] text-bronze">
              {FOUNDER.eyebrow}
            </p>

            {/* opening quotation mark */}
            <span className="mt-6 block font-serif text-6xl leading-none text-bronze/50">
              &ldquo;
            </span>

            <blockquote className="-mt-6 font-serif text-2xl font-normal leading-[1.5] tracking-tight text-charcoal md:text-[1.7rem]">
              {FOUNDER.message}
            </blockquote>

            <div className="mt-10 h-px w-16 bg-bronze" />

            <div className="mt-6">
              <p className="font-serif text-2xl italic text-charcoal">{FOUNDER.name}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-charcoal/55">
                {FOUNDER.role}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
