import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products, getCollectionProducts, collectionNav } from "@/data/products";

const categories = ["Shop All", "Kurtis", "Dresses", "Sets", "Tops", "Bottoms"];

export const metadata = { title: "Shop — Ethnicka" };

export default function ShopPage({ searchParams }) {
  const category = searchParams?.category || "Shop All";
  const tag = searchParams?.tag || null;
  const collection = searchParams?.collection || null;

  let list = products;
  if (collection) list = getCollectionProducts(collection);
  if (tag) list = list.filter((p) => p.tags.includes(tag));
  if (category && category !== "Shop All")
    list = list.filter((p) => p.category === category);

  const collectionLabel =
    collection &&
    (collectionNav.find((c) => c.slug === collection)?.label || collection);
  const heading = collectionLabel
    ? collectionLabel
    : tag
    ? tag.charAt(0).toUpperCase() + tag.slice(1)
    : category;

  return (
    <div className="wrap py-10">
      <nav className="mb-6 text-xs text-mocha">
        <Link href="/" className="link-underline">
          Home
        </Link>{" "}
        / <span className="text-ink">{heading}</span>
      </nav>

      <div className="mb-8">
        <h1 className="section-title">{heading}</h1>
        <p className="mt-1 text-sm text-mocha">
          {list.length} {list.length === 1 ? "style" : "styles"}
        </p>
      </div>

      {/* category filter chips */}
      <div className="no-scrollbar mb-10 flex gap-2 overflow-x-auto pb-2">
        {categories.map((c) => {
          const active = c === category && !tag;
          return (
            <Link
              key={c}
              href={c === "Shop All" ? "/shop" : `/shop?category=${c}`}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] transition ${
                active
                  ? "bg-ink text-cream"
                  : "border border-ink/20 text-mocha hover:border-ink"
              }`}
            >
              {c}
            </Link>
          );
        })}
      </div>

      {list.length === 0 ? (
        <p className="py-20 text-center text-mocha">
          No styles here yet — check back soon.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
