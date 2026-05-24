import Image from "next/image";
import Link from "next/link";

import { whatsappLink } from "@/data/site";

type ProductCardProps = {
  image: string;
  name: string;
  price: string;
  category: string;
  originalPrice: string;
  badge: string;
  moq: string;
};

export function ProductCard({
  image,
  name,
  price,
  category,
  originalPrice,
  badge,
  moq
}: ProductCardProps) {
  const message = `${whatsappLink}%20I'm%20interested%20in%20${encodeURIComponent(
    name
  )}.`;

  return (
    <article className="group overflow-hidden rounded-[1.35rem] border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f3f3f3]">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
          {badge}
        </div>
      </div>
      <div className="space-y-4 p-4">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
            {category}
          </p>
          <h3 className="line-clamp-2 text-[15px] font-semibold text-ink">{name}</h3>
          <div className="flex items-center gap-2 text-sm">
            <p className="text-lg font-bold text-ink">{price}</p>
            <p className="text-neutral-400 line-through">{originalPrice}</p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
            {moq}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-black px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition hover:bg-black hover:text-white"
          >
            View Details
          </button>
          <Link
            href={message}
            target="_blank"
            className="inline-flex flex-1 items-center justify-center rounded-full bg-black px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-neutral-700"
          >
            WhatsApp
          </Link>
        </div>
      </div>
    </article>
  );
}
