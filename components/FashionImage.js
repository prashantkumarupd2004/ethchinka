import Image from "next/image";

/**
 * Replaceable hero imagery.
 *
 * To use your own campaign photographs, drop files in /public/images/ and
 * replace the entries in HERO_IMAGES (e.g. "/images/hero-1.jpg").
 * These free-license Unsplash editorial portraits are HD placeholders.
 */
// 4K / HD editorial portraits (Unsplash, free license).
const hd = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&h=3200&q=95`;

export const HERO_IMAGES = [
  {
    src: hd("1490481651871-ab68de25d43d"),
    alt: "Fashion model in an elegant editorial pose",
  },
  {
    src: hd("1483985988355-763728e1935b"),
    alt: "Model in a refined couture outfit",
  },
  {
    src: hd("1529139574466-a303027c1d8b"),
    alt: "Studio fashion portrait with soft lighting",
  },
  {
    src: hd("1515886657613-9f3515b0c78f"),
    alt: "Model showcasing a statement designer look",
  },
];

// First image, exported for convenience / single-image use.
export const HERO_IMAGE = HERO_IMAGES[0].src;

export default function FashionImage({
  src = HERO_IMAGE,
  alt = "Editorial fashion campaign photograph",
  priority = true,
  className = "",
  imgClassName = "",
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}
