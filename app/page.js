import Link from "next/link";
import Hero from "@/components/Hero";
import CategoryStrip from "@/components/CategoryStrip";
import ProductRail from "@/components/ProductRail";
import SaleCountdown from "@/components/SaleCountdown";
import CuratedTabs from "@/components/CuratedTabs";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import LookbookGallery from "@/components/LookbookGallery";
import FounderSection from "@/components/FounderSection";
import InstagramSection from "@/components/InstagramSection";
import { byTag, products } from "@/data/products";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* editorial lookbook mosaic */}
      <LookbookGallery />

      <Marquee />

      <ProductRail
        title="Muse SS2"
        products={byTag("new")}
        href="/shop?tag=new"
      />

      <CategoryStrip />

      <ProductRail
        subtitle="Bestsellers"
        title="Most Wanted"
        products={byTag("trending")}
        href="/shop?tag=trending"
      />

      <ProductRail
        emphasis="Festive"
        title="Collection"
        products={byTag("trending").slice().reverse()}
        href="/shop"
      />

      <CuratedTabs />

      <SaleCountdown products={byTag("trending")} />

      {/* founder's message */}
      <FounderSection />

      <ProductRail
        subtitle="Just for you"
        title="You may also like"
        products={products.slice(4, 8)}
        href="/shop"
      />

      {/* latest on instagram — sits just above the footer */}
      <InstagramSection />
    </>
  );
}
