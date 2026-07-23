import Image from "next/image";
import { IMAGE_POOL, TONE } from "@/data/products";

const src = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?${TONE}&w=${w}&h=${h}`;

// Masonry mosaic — mixed-size lifestyle shots that read like an editorial
// lookbook. Column-span / row-span vary to create the collage rhythm.
const tiles = [
  { id: IMAGE_POOL[0], span: "row-span-2" },
  { id: IMAGE_POOL[1], span: "" },
  { id: IMAGE_POOL[4], span: "row-span-2" },
  { id: IMAGE_POOL[3], span: "row-span-2" },
  { id: IMAGE_POOL[2], span: "" },
  { id: IMAGE_POOL[7], span: "" },
  { id: IMAGE_POOL[9], span: "" },
];

export default function LookbookGallery() {
  return (
    <section className="wrap py-6">
      <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
        {tiles.map((t, i) => (
          <div
            key={i}
            className={`group relative overflow-hidden rounded-[1.5rem] bg-[#ece6df] ${t.span}`}
          >
            <Image
              src={src(t.id, 700, 900)}
              alt="Ethnicka lookbook"
              fill
              sizes="(max-width:768px) 50vw, 25vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
