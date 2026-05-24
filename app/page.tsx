import Image from "next/image";
import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  categoryShowcase,
  heroCards,
  products,
  promoPoints,
  reviewCards,
  storeBenefits,
  topCategories,
  trustStats,
  whatsappLink
} from "@/data/site";

export default function HomePage() {
  const movingPromoPoints = [...promoPoints, ...promoPoints];

  return (
    <div className="pb-16">
      <section className="overflow-hidden border-b border-black bg-black py-3 text-white">
        <div className="marquee-track flex items-center gap-10 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.22em]">
          {movingPromoPoints.map((point, index) => (
            <p key={`${point}-${index}`} className="pl-6">
              {point}
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <div className="grid gap-4 rounded-[1.5rem] border border-black bg-white p-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[420px] overflow-hidden rounded-[1.2rem] bg-neutral-100">
                <Image
                  src="/products/photos/hero-women.jpg"
                  alt="Monochrome fashion collection"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-between gap-6 p-2">
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
                    Brands Mandi Bareilly
                  </p>
                  <h1 className="max-w-md font-serif text-4xl leading-none text-ink sm:text-5xl">
                    Surplus fashion catalogue built to look like a real store.
                  </h1>
                  <p className="max-w-md text-sm leading-7 text-neutral-600 sm:text-base">
                    Browse branded shirts, Ralph Lauren, U.S. Polo, perfumes,
                    shoes, and more in a clean black and white collection layout.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/collection"
                    className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-700"
                  >
                    Shop Collection
                  </Link>
                  <Link
                    href={whatsappLink}
                    target="_blank"
                    className="inline-flex items-center justify-center rounded-full border border-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition hover:bg-black hover:text-white"
                  >
                    WhatsApp Enquiry
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {heroCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.08}>
                <article className="overflow-hidden rounded-[1.5rem] border border-black bg-white">
                  <div className="relative aspect-[16/11]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 30vw"
                    />
                  </div>
                  <div className="space-y-2 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
                      Featured
                    </p>
                    <h2 className="font-serif text-2xl text-ink">{card.title}</h2>
                    <p className="text-sm leading-6 text-neutral-600">{card.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {trustStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <div className="rounded-[1.25rem] border border-black bg-white p-4">
                <p className="text-2xl font-bold text-ink">{stat.value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-neutral-500">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Top Categories"
            title="Browse by category like a wholesale fashion store."
            description="Explore branded shirts, premium casualwear, perfumes, shoes, and fresh arrivals in a more product-focused layout."
          />
        </Reveal>
        <div className="mt-6 flex flex-wrap gap-3">
          {topCategories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink"
            >
              {category}
            </span>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {categoryShowcase.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="overflow-hidden rounded-[1.4rem] border border-black bg-white">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{item.count}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Best Sellers"
            title="Fresh products with strong fashion photography."
            description="Large product images and clean pricing blocks make branded shirts, perfumes, shoes, and fashion picks easier to browse."
          />
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.slice(0, 8).map((product, index) => (
            <Reveal key={product.id} delay={index * 0.04}>
              <ProductCard {...product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-3">
          {storeBenefits.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="rounded-[1.4rem] border border-black bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
                  Store Benefit
                </p>
                <h3 className="mt-4 font-serif text-2xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[1.6rem] border border-black bg-black p-6 text-white lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                New In
              </p>
              <h2 className="font-serif text-4xl leading-none">
                Fresh branded shirts, perfumes, shoes, and premium casual picks.
              </h2>
              <p className="max-w-lg text-sm leading-7 text-white/70">
                Browse trending styles, check brand-focused collections, and move quickly from product discovery to WhatsApp enquiry.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {reviewCards.map((review, index) => (
              <Reveal key={review.title} delay={index * 0.05}>
                <div className="rounded-[1.2rem] border border-white/15 bg-white/5 p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/65">
                    {review.name}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl">{review.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/75">{review.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
