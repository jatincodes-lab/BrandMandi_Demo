import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { whatsappLink } from "@/data/site";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Talk, enquire, and visit."
          description="The site keeps conversion simple: product browsing first, then direct WhatsApp and contact follow-up."
        />
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal delay={0.08}>
          <div className="space-y-6 rounded-[1.8rem] border border-black bg-black p-7 text-white">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">
                Reach Us
              </p>
              <h3 className="mt-3 font-serif text-3xl text-white">Start with WhatsApp</h3>
              <p className="mt-3 text-base leading-7 text-white/75">
                Ask for branded shirts, perfumes, shoes, latest drops, available sizes, combo deals, or video previews.
              </p>
            </div>
            <Link
              href={whatsappLink}
              target="_blank"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
            >
              Contact on WhatsApp
            </Link>
            <div className="grid gap-4 text-sm text-white/75">
              <p>Instagram: @brandsmandi_bareilly</p>
              <p>Email: thebrandmandi4@gmail.com</p>
              <p>Phone: +91 7210142807</p>
              <p>Location: Civil Lines, Bareilly, Uttar Pradesh</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="grid gap-6">
            <form className="rounded-[1.8rem] border border-black bg-white p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="rounded-2xl border border-black/20 px-4 py-3 outline-none transition focus:border-black"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="rounded-2xl border border-black/20 px-4 py-3 outline-none transition focus:border-black"
                />
              </div>
              <input
                type="text"
                placeholder="Phone Number"
                className="mt-4 w-full rounded-2xl border border-black/20 px-4 py-3 outline-none transition focus:border-black"
              />
              <textarea
                placeholder="Tell us what you are looking for"
                rows={5}
                className="mt-4 w-full rounded-2xl border border-black/20 px-4 py-3 outline-none transition focus:border-black"
              />
              <button
                type="submit"
                className="mt-4 inline-flex rounded-full bg-ink px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-700"
              >
                Send Enquiry
              </button>
            </form>

            <div className="overflow-hidden rounded-[1.8rem] border border-black bg-white">
              <iframe
                title="Brands Mandi Bareilly map"
                src="https://www.google.com/maps?q=Bareilly%2C%20Uttar%20Pradesh&z=13&output=embed"
                className="h-[340px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
