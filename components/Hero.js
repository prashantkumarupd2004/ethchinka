"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "@/components/Button";
import { HERO_IMAGES } from "@/components/FashionImage";
import BenefitBar from "@/components/BenefitBar";

export default function Hero() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO_IMAGES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="mx-auto grid min-h-screen w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-5 pt-28 pb-10 sm:px-8 md:grid-cols-2 md:gap-14 lg:px-12">
        {/* ---- left: typography ---- */}
        <div className="order-2 md:order-1">
          <p className="hero-fade text-[12px] uppercase tracking-[0.4em] text-bronze" style={{ animationDelay: "0.15s" }}>
            Spring / Summer 2026
          </p>

          <h1 className="hero-fade mt-7 font-serif text-[13vw] font-medium leading-[0.95] tracking-tight text-charcoal sm:text-6xl lg:text-[5rem]" style={{ animationDelay: "0.3s" }}>
            Elevated<br />
            Essentials.<br />
            <span className="italic">Timeless You.</span>
          </h1>

          <div className="hero-fade mt-8 flex items-center gap-4" style={{ animationDelay: "0.45s" }}>
            <span className="h-px w-16 bg-bronze" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-charcoal/50">
              Couture · Est. 2020
            </span>
          </div>

          <p className="hero-fade mt-6 max-w-md text-[15px] leading-relaxed text-charcoal/70" style={{ animationDelay: "0.55s" }}>
            Thoughtfully designed. Beautifully crafted.
            <br />
            For every moment that matters.
          </p>

          <div className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4" style={{ animationDelay: "0.7s" }}>
            <Button href="/shop" variant="primary">Explore Collection</Button>
            <Button href="/shop?tag=new" variant="secondary">View Lookbook</Button>
          </div>
        </div>

        {/* ---- right: arched couture frame ---- */}
        <div className="order-1 md:order-2">
          <div className="relative mx-auto max-w-[440px]">
            {/* new season label */}
            <div className="absolute -left-2 top-6 z-20 hidden text-right sm:-left-8 lg:block">
              <p className="text-[10px] uppercase tracking-[0.35em] text-charcoal/70">New</p>
              <p className="text-[10px] uppercase tracking-[0.35em] text-charcoal/70">Season</p>
              <div className="my-1.5 ml-auto h-px w-8 bg-bronze" />
              <p className="font-serif text-lg tracking-[0.25em] text-charcoal">2026</p>
            </div>

            {/* thin gold arch frame */}
            <div
              className="hero-fade relative border border-bronze/45 p-2.5 shadow-luxe-lg"
              style={{ borderRadius: "220px 220px 12px 12px", animationDelay: "0.35s" }}
            >
              <div
                className="relative aspect-[3/4.1] overflow-hidden bg-[#ece6df]"
                style={{ borderRadius: "210px 210px 8px 8px" }}
              >
                {HERO_IMAGES.map((im, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
                      idx === slide ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src={im.src}
                      alt={im.alt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width:768px) 90vw, 440px"
                      className={`object-cover object-[60%_center] ${idx === slide ? "animate-kenburns" : ""}`}
                    />
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
              </div>
            </div>

            {/* slider dots */}
            <div className="mt-6 flex justify-center gap-2">
              {HERO_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === slide ? "w-8 bg-charcoal" : "w-4 bg-charcoal/30 hover:bg-charcoal/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* full-width benefits strip */}
      <div className="border-t border-charcoal/10 bg-ivory py-5">
        <BenefitBar />
      </div>
    </section>
  );
}
