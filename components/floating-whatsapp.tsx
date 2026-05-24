import Link from "next/link";

import { whatsappLink } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <Link
      href={whatsappLink}
      target="_blank"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full border border-white/15 bg-black px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-black">
        WA
      </span>
      Chat Now
    </Link>
  );
}
