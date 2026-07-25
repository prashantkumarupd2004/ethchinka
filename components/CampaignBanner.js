import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { IMAGE_POOL, TONE } from "@/data/products";

/**
 * Large full-bleed editorial campaign banner. Copy is passed in so the same
 * component can be reused for different seasonal drops.
 */
export default function CampaignBanner({
  eyebrow = "The Festive Edit · 2026",
  title = "Dressed for every celebration",
  text = "Hand-finished silhouettes in rich, festive tones — made to be remembered.",
  ctaLabel = "Shop the Edit",
  ctaHref = "/shop?collection=festive",
  image = IMAGE_POOL[3],
}) {
  const src = `https://images.unsplash.com/photo-${image}?${TONE}&w=2000&h=1100&q=90`;

  return (
    <section className="wrap py-14">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-charcoal">
          <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[21/9]">
            <Image
              src={src}
              alt={title}
              fill
              sizes="(max-width:1360px) 100vw, 1360px"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/30 to-transparent" />
          </div>

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-xl px-7 sm:px-12 lg:px-16">
              <p className="text-[11px] uppercase tracking-[0.35em] text-champagne">
                {eyebrow}
              </p>
              <h2 className="mt-5 font-serif text-3xl font-normal leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-relaxed text-white/80">
                {text}
              </p>
              <div className="mt-8">
                <Button href={ctaHref} variant="primary">
                  {ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
