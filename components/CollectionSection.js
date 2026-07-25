import SectionHeader from "@/components/SectionHeader";
import ProductCarousel from "@/components/ProductCarousel";
import Reveal from "@/components/Reveal";

/**
 * A titled homepage product section: eyebrow/subtitle, editorial title,
 * "View All" link and a swipeable product carousel.
 */
export default function CollectionSection({
  title,
  emphasis,
  subtitle,
  products = [],
  href = "/shop",
  linkLabel = "View All",
  className = "",
}) {
  if (!products.length) return null;
  return (
    <section className={`wrap py-14 ${className}`}>
      <Reveal>
        <SectionHeader
          eyebrow={subtitle}
          emphasis={emphasis}
          title={title}
          href={href}
          linkLabel={linkLabel}
        />
      </Reveal>
      <Reveal>
        <ProductCarousel products={products} />
      </Reveal>
    </section>
  );
}
