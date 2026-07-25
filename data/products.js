// Mock product catalogue for the Ethnicka storefront (Phase 1 — frontend only).
// Images use Unsplash source URLs; swap for real product photography later.

// Unified editorial tone — a subtle desaturation + warmth applied to EVERY
// image so the whole store reads as one cohesive lookbook.
export const TONE = "auto=format&fit=crop&sat=-16&q=85";

export const img = (id, w = 900, h = 1200) =>
  `https://images.unsplash.com/photo-${id}?${TONE}&w=${w}&h=${h}`;

// Curated pool of women's fashion / editorial portraits with a shared warm,
// neutral palette. Swap these IDs for your real product photography later.
export const IMAGE_POOL = [
  "1490481651871-ab68de25d43d",
  "1539008835657-9e8e9680c956",
  "1515372039744-b8f02a3ae446",
  "1485462537746-965f33f7f6a7",
  "1503342217505-b0a15ec3261c",
  "1487412720507-e7ab37603c6f",
  "1595777457583-95e059d581b8",
  "1594633312681-425c7b97ccd1",
  "1496747611176-843222e1e57c",
  "1483985988355-763728e1935b",
  "1441984904996-e0b6ba687e04",
  "1469334031218-e382a71b716b",
];

export const products = [
  {
    slug: "saffron-anarkali-kurti",
    name: "Saffron Anarkali Kurti",
    category: "Kurtis",
    subcategory: "Long",
    price: 2490,
    mrp: 3200,
    colors: ["Saffron", "Ivory"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Bestseller",
    images: [img("1594633312681-425c7b97ccd1"), img("1583391733956-6c78276477e2")],
    tags: ["new", "trending", "restocked"],
    desc: "A flowing floor-length anarkali in breathable cotton-silk with delicate hand-block detailing at the yoke.",
  },
  {
    slug: "ivory-corset-kurti",
    name: "Ivory Corset Kurti",
    category: "Kurtis",
    subcategory: "Corset",
    price: 2890,
    mrp: 3600,
    colors: ["Ivory", "Sage"],
    sizes: ["S", "M", "L", "XL"],
    badge: "New",
    images: [img("1595777457583-95e059d581b8"), img("1490481651871-ab68de25d43d")],
    tags: ["new", "tops"],
    desc: "Structured corset bodice meets a soft A-line skirt — a modern silhouette for evening occasions.",
  },
  {
    slug: "terracotta-maxi-dress",
    name: "Terracotta Maxi Dress",
    category: "Dresses",
    subcategory: "Maxi",
    price: 3290,
    mrp: 4100,
    colors: ["Terracotta", "Olive"],
    sizes: ["XS", "S", "M", "L"],
    badge: "Trending",
    images: [img("1539008835657-9e8e9680c956"), img("1515372039744-b8f02a3ae446")],
    tags: ["trending", "dresses", "new"],
    desc: "An earthy tiered maxi with a smocked bodice and adjustable straps — effortless from brunch to sunset.",
  },
  {
    slug: "sage-mini-dress",
    name: "Sage Mini Dress",
    category: "Dresses",
    subcategory: "Mini",
    price: 2190,
    mrp: 2700,
    colors: ["Sage", "Blush"],
    sizes: ["XS", "S", "M", "L"],
    badge: null,
    images: [img("1496747611176-843222e1e57c"), img("1502716119720-b23a93e5fe1b")],
    tags: ["dresses", "restocked"],
    desc: "A playful mini in crinkled cotton with puff sleeves and a tie waist.",
  },
  {
    slug: "olive-skirt-set",
    name: "Olive Skirt Set",
    category: "Sets",
    subcategory: "Skirt-set",
    price: 3990,
    mrp: 4900,
    colors: ["Olive", "Rust"],
    sizes: ["S", "M", "L", "XL"],
    badge: "New",
    images: [img("1487412720507-e7ab37603c6f"), img("1485462537746-965f33f7f6a7")],
    tags: ["new", "sets"],
    desc: "A co-ord skirt and cropped blouse in handwoven ikat — wear it together or style it apart.",
  },
  {
    slug: "rust-halter-top",
    name: "Rust Halter Top",
    category: "Tops",
    subcategory: "Halter",
    price: 1290,
    mrp: 1700,
    colors: ["Rust", "Black"],
    sizes: ["XS", "S", "M", "L"],
    badge: "Leaving Soon",
    images: [img("1503342217505-b0a15ec3261c"), img("1434389677669-e08b4cac3105")],
    tags: ["tops", "trending"],
    desc: "A backless halter in liquid satin — the little top that does a lot.",
  },
  {
    slug: "clay-wide-pants",
    name: "Clay Wide-Leg Pants",
    category: "Bottoms",
    subcategory: "Pants",
    price: 1990,
    mrp: 2500,
    colors: ["Clay", "Charcoal"],
    sizes: ["S", "M", "L", "XL"],
    badge: null,
    images: [img("1594633312681-425c7b97ccd1"), img("1483985988355-763728e1935b")],
    tags: ["bottoms", "restocked"],
    desc: "High-waisted wide-leg trousers with a fluid drape and hidden side pockets.",
  },
  {
    slug: "blush-tiered-skirt",
    name: "Blush Tiered Skirt",
    category: "Bottoms",
    subcategory: "Skirts",
    price: 2290,
    mrp: 2900,
    colors: ["Blush", "Ivory"],
    sizes: ["XS", "S", "M", "L"],
    badge: "Trending",
    images: [img("1445205170230-053b83016050"), img("1490481651871-ab68de25d43d")],
    tags: ["bottoms", "trending", "new"],
    desc: "A romantic maxi skirt with three airy tiers and an elasticated waist.",
  },
  {
    slug: "ivory-sleeveless-kurti",
    name: "Ivory Sleeveless Kurti",
    category: "Kurtis",
    subcategory: "Sleeveless",
    price: 1790,
    mrp: 2300,
    colors: ["Ivory", "Sky"],
    sizes: ["S", "M", "L", "XL"],
    badge: null,
    images: [img("1515886657613-9f3515b0c78f"), img("1496747611176-843222e1e57c")],
    tags: ["restocked", "kurtis"],
    desc: "Clean-lined sleeveless kurti in slub cotton — a wardrobe workhorse.",
  },
  {
    slug: "charcoal-two-piece-set",
    name: "Charcoal 2-Piece Set",
    category: "Sets",
    subcategory: "2-piece",
    price: 3590,
    mrp: 4400,
    colors: ["Charcoal", "Wine"],
    sizes: ["S", "M", "L"],
    badge: "Leaving Soon",
    images: [img("1485968579580-b6d095142e6e"), img("1487412720507-e7ab37603c6f")],
    tags: ["sets", "trending"],
    desc: "A sleek matching top and trouser set with tonal embroidery.",
  },
  {
    slug: "olive-loose-top",
    name: "Olive Loose-Fit Top",
    category: "Tops",
    subcategory: "Loose fitted",
    price: 1490,
    mrp: 1900,
    colors: ["Olive", "Ecru"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "New",
    images: [img("1434389677669-e08b4cac3105"), img("1503342217505-b0a15ec3261c")],
    tags: ["tops", "new", "restocked"],
    desc: "An oversized boxy top with dropped shoulders and a curved hem.",
  },
  {
    slug: "wine-deep-back-kurti",
    name: "Wine Deep-Back Kurti",
    category: "Kurtis",
    subcategory: "Deep Back",
    price: 2690,
    mrp: 3400,
    colors: ["Wine", "Black"],
    sizes: ["S", "M", "L"],
    badge: "Bestseller",
    images: [img("1490481651871-ab68de25d43d"), img("1583391733956-6c78276477e2")],
    tags: ["kurtis", "trending", "new"],
    desc: "A statement kurti with a plunging tie-back and side slits.",
  },
];

// Assign every product a consistent, distinct pair of images from the pool so
// the catalogue looks like one cohesive shoot (no random mismatched photos).
// Also derive the boolean presentation flags a ProductCard needs, so the card
// never has to re-parse tags/badge strings itself.
products.forEach((p, idx) => {
  const a = IMAGE_POOL[idx % IMAGE_POOL.length];
  const b = IMAGE_POOL[(idx + 6) % IMAGE_POOL.length];
  p.images = [img(a), img(b)];

  p.id = p.id || p.slug;
  p.compareAtPrice = p.mrp;
  p.discountPercentage =
    p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
  p.isNew = p.tags.includes("new") || p.badge === "New";
  p.isSale = p.mrp > p.price;
  p.isBestSeller = p.badge === "Bestseller";
  p.isLeaving = p.badge === "Leaving Soon" || p.tags.includes("leaving");
});

export const getProduct = (slug) => products.find((p) => p.slug === slug);

export const byTag = (tag) => products.filter((p) => p.tags.includes(tag));

export const byCategory = (cat) =>
  cat && cat !== "Shop All"
    ? products.filter((p) => p.category === cat)
    : products;

export const discountPct = (p) =>
  p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

export const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

export const navMenu = [
  {
    label: "New In",
    href: "/shop?tag=new",
    columns: [
      {
        title: "Just Landed",
        links: [
          { label: "All New Arrivals", href: "/shop?tag=new" },
          { label: "This Week", href: "/shop?tag=new" },
          { label: "Back in Stock", href: "/shop?tag=restocked" },
        ],
      },
    ],
  },
  {
    label: "Kurtis",
    href: "/shop?category=Kurtis",
    columns: [
      {
        title: "Kurtis",
        links: [
          { label: "Short", href: "/shop?category=Kurtis" },
          { label: "Long", href: "/shop?category=Kurtis" },
          { label: "Sleeveless", href: "/shop?category=Kurtis" },
          { label: "Corset", href: "/shop?category=Kurtis" },
          { label: "Deep Back", href: "/shop?category=Kurtis" },
          { label: "All Kurtis", href: "/shop?category=Kurtis" },
        ],
      },
    ],
  },
  {
    label: "Dresses",
    href: "/shop?category=Dresses",
    columns: [
      {
        title: "Dresses",
        links: [
          { label: "Maxi", href: "/shop?category=Dresses" },
          { label: "Mini", href: "/shop?category=Dresses" },
          { label: "Shop All", href: "/shop?category=Dresses" },
        ],
      },
    ],
  },
  {
    label: "Sets",
    href: "/shop?category=Sets",
    columns: [
      {
        title: "Co-ords & Sets",
        links: [
          { label: "Skirt-set", href: "/shop?category=Sets" },
          { label: "3-piece", href: "/shop?category=Sets" },
          { label: "2-piece", href: "/shop?category=Sets" },
        ],
      },
    ],
  },
  {
    label: "Tops",
    href: "/shop?category=Tops",
    columns: [
      {
        title: "Tops",
        links: [
          { label: "Corset", href: "/shop?category=Tops" },
          { label: "Halter", href: "/shop?category=Tops" },
          { label: "Fitted", href: "/shop?category=Tops" },
          { label: "Loose fitted", href: "/shop?category=Tops" },
        ],
      },
    ],
  },
  {
    label: "Bottoms",
    href: "/shop?category=Bottoms",
    columns: [
      {
        title: "Bottoms",
        links: [
          { label: "Pants", href: "/shop?category=Bottoms" },
          { label: "Skirts", href: "/shop?category=Bottoms" },
        ],
      },
    ],
  },
  { label: "Shop All", href: "/shop", columns: null },
];

// ---------------------------------------------------------------------------
// Central configuration objects — everything editorial on the homepage reads
// from here so copy, links and ordering can be changed in one place later.
// ---------------------------------------------------------------------------

// Top announcement bar messages. `strong` renders as an emphasised chip.
export const announcements = [
  { text: "Curated collection for you babe", strong: false },
  { text: "UPTO 50% OFF", strong: true },
  { text: "Free Shipping over ₹899", strong: false },
  { text: "7 Days Easy Returns", strong: false },
  { text: "Shipping Information", strong: false, href: "#shipping" },
];

// Primary header navigation (desktop centre + mobile drawer).
export const headerNav = [
  { label: "New In", href: "/shop?tag=new" },
  { label: "Shop All", href: "/shop" },
  { label: "Dresses", href: "/shop?category=Dresses", hasMega: true },
  { label: "Kurtis", href: "/shop?category=Kurtis", hasMega: true },
  { label: "Tops", href: "/shop?category=Tops", hasMega: true },
  { label: "Collections", href: "/shop", hasMega: true },
];

// Editorial collection selector shown under the hero. Each entry links to a
// filtered listing page and maps to a filter used by getCollectionProducts().
export const collectionNav = [
  { label: "New In", slug: "new", href: "/shop?tag=new" },
  { label: "Most Wanted", slug: "trending", href: "/shop?tag=trending" },
  { label: "Festive Bangers", slug: "festive", href: "/shop?collection=festive" },
  { label: "Nazar Na Lage", slug: "nazar", href: "/shop?collection=nazar" },
  { label: "Nisho Muse", slug: "muse", href: "/shop?collection=muse" },
  { label: "Restocked", slug: "restocked", href: "/shop?tag=restocked" },
  { label: "Leaving Soon", slug: "leaving", href: "/shop?collection=leaving" },
  { label: "Shop All", slug: "all", href: "/shop" },
];

// Resolve a collection slug to a product list. Falls back to a rotating slice
// so every editorial collection always has something to show.
export const getCollectionProducts = (slug) => {
  switch (slug) {
    case "new":
      return byTag("new");
    case "trending":
      return byTag("trending");
    case "restocked":
      return byTag("restocked");
    case "leaving":
      return products.filter((p) => p.isLeaving);
    case "festive":
      return byTag("trending").slice().reverse();
    case "nazar":
      return products.filter((p) => p.category === "Dresses" || p.category === "Sets");
    case "muse":
      return products.slice(2, 8);
    case "all":
    default:
      return products;
  }
};

// Shop-by-category cards (editorial grid).
export const shopCategories = [
  { name: "Tops", href: "/shop?category=Tops", img: IMAGE_POOL[5], size: "tall" },
  { name: "Dresses", href: "/shop?category=Dresses", img: IMAGE_POOL[1], size: "wide" },
  { name: "Kurtis", href: "/shop?category=Kurtis", img: IMAGE_POOL[0], size: "normal" },
  { name: "Bottoms", href: "/shop?category=Bottoms", img: IMAGE_POOL[6], size: "normal" },
  { name: "Sets", href: "/shop?category=Sets", img: IMAGE_POOL[4], size: "wide" },
  { name: "Accessories", href: "/shop?category=Accessories", img: IMAGE_POOL[8], size: "tall" },
];

export const catImg = (id, w = 800, h = 1000) =>
  `https://images.unsplash.com/photo-${id}?${TONE}&w=${w}&h=${h}`;
