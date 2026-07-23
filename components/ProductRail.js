import ProductCard from "@/components/ProductCard";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

export default function ProductRail({ title, emphasis, subtitle, products, href = "/shop" }) {
  return (
    <section className="wrap py-14">
      <Reveal>
        <SectionHeader
          eyebrow={subtitle}
          emphasis={emphasis}
          title={title}
          href={href}
          linkLabel="Discover More"
        />
      </Reveal>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {products.slice(0, 4).map((p, idx) => (
          <Reveal key={p.slug} delay={idx * 80}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
