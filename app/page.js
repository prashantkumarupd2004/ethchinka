import Hero from "@/components/Hero";
import CollectionNavigation from "@/components/CollectionNavigation";
import TrendingSection, {
  festiveProducts,
  mostWantedProducts,
} from "@/components/TrendingSection";
import CuratedTabs from "@/components/CuratedTabs";
import ShopTheLook from "@/components/ShopTheLook";
import VipOfferBanner from "@/components/VipOfferBanner";
import TrustBadges from "@/components/TrustBadges";
import FounderSection from "@/components/FounderSection";

export default function HomePage() {
  return (
    <>
      {/* 1 — VIP Offer Banner */}
      <VipOfferBanner />

      {/* 2 — Hero Slider */}
      <Hero />

      {/* 3 — Category Navigation (Dresses, Kurtis, Tops, Collections) */}
      <CollectionNavigation />

      {/* 4 — Trending Now (Luxury 3D Product Carousel + Color Swatches) */}
      <TrendingSection
        eyebrow="WHAT EVERYONE'S WEARING"
        title="Trending Now"
        description="Handpicked styles loved by everyone this week"
        href="/shop?tag=trending"
      />

      {/* 5 — Pinterest Style Board */}
      <CuratedTabs />

      {/* 6 — Shop The Look (Interactive Editorial Hotspots) */}
      <ShopTheLook />

      {/* 7 — Festive Collection (Luxury 3D Product Carousel) */}
      <TrendingSection
        eyebrow="DRESSED TO CELEBRATE"
        title="Festive Collection"
        description="Exquisite zari work and statement silhouettes for royal celebrations"
        href="/shop?collection=festive"
        products={festiveProducts}
      />

      {/* 8 — Most Wanted (Luxury 3D Product Carousel) */}
      <TrendingSection
        eyebrow="BESTSELLERS OF THE SEASON"
        title="Most Wanted"
        description="Our most requested luxury pieces back in high demand"
        href="/shop?tag=new"
        products={mostWantedProducts}
      />

      {/* 9 — Brand Trust & Heritage Badges */}
      <TrustBadges />

      {/* 10 — Founder Section */}
      <FounderSection />
    </>
  );
}
