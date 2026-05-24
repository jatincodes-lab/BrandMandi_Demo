import Link from "next/link";

import { navLinks, whatsappLink } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-black bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div className="space-y-4">
          <p className="font-serif text-2xl">Brands Mandi Bareilly</p>
          <p className="max-w-md text-sm leading-7 text-white/70">
            Premium surplus clothing with branded shirts, Ralph Lauren, U.S. Polo,
            perfumes, shoes, and trend-led fashion pieces built for WhatsApp enquiries.
          </p>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">
            Explore
          </p>
          <div className="space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm text-white/80 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">
            Connect
          </p>
          <div className="space-y-3 text-sm text-white/80">
            <Link href={whatsappLink} target="_blank" className="block hover:text-white">
              WhatsApp
            </Link>
            <Link href="https://www.instagram.com/brandsmandi_bareilly/" target="_blank" className="block hover:text-white">
              Instagram
            </Link>
            <p>thebrandmandi4@gmail.com</p>
            <p>+91 7210142807</p>
            <p>Bareilly, Uttar Pradesh</p>
            <p>Support: Mon - Sat</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
