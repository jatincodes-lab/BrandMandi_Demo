import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { aboutPoints } from "@/data/site";

const pillars = [
  {
    title: "Brand story",
    body: "Brands Mandi Bareilly is positioned as a surplus-fashion store with fast-moving styles, visual appeal, and strong price perception."
  },
  {
    title: "Surplus with standards",
    body: "The site focuses on making surplus clothing feel curated rather than leftover, with product sections that look retail-ready."
  },
  {
    title: "Mission",
    body: "Present affordable fashion in a way that still feels premium, trustworthy, and simple to browse from mobile traffic."
  }
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <div className="relative min-h-[420px] overflow-hidden rounded-[1.8rem] border border-black">
            <Image
              src="/products/photos/about.jpg"
              alt="Black and white fashion visual"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <SectionHeading
            eyebrow="About Us"
            title="A brand site designed to feel more sellable."
            description="The presentation uses stronger clothing imagery, denser product sections, and a cleaner monochrome layout to keep the collection premium and easy to browse."
          />
          <div className="mt-8 space-y-3 rounded-[1.5rem] border border-black bg-black p-5 text-white">
            {aboutPoints.map((point) => (
              <p key={point} className="text-sm leading-7 text-white/75">
                {point}
              </p>
            ))}
          </div>
          <div className="mt-8 grid gap-5">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="rounded-[1.4rem] border border-black bg-white p-6">
                <h3 className="font-serif text-2xl text-ink">{pillar.title}</h3>
                <p className="mt-3 text-base leading-7 text-neutral-600">{pillar.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
