"use client";

import { useState } from "react";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { products, topCategories } from "@/data/site";

const allCategories = ["All", ...topCategories];

export default function CollectionPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Collection"
          title="Browse the full catalogue."
          description="This page leans into a product-grid shopping flow, with direct filtering and stronger visual density."
        />
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-3">
          {allCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                activeCategory === category
                  ? "border-black bg-black text-white"
                  : "border-black/15 bg-white text-ink hover:border-black hover:bg-black hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {filteredProducts.map((product, index) => (
          <Reveal key={product.id} delay={index * 0.05}>
            <ProductCard {...product} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
