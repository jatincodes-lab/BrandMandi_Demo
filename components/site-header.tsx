"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { navLinks, whatsappLink } from "@/data/site";
import { topCategories } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="grid h-11 w-11 place-items-center rounded-full bg-ink text-sm font-bold uppercase tracking-[0.18em] text-white">
            BM
          </div>
          <div>
            <p className="font-serif text-lg tracking-wide text-ink">Brands Mandi</p>
            <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">Bareilly</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  active ? "text-ink" : "text-neutral-500 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href={whatsappLink}
            target="_blank"
            className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
          >
            WhatsApp
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-ink transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-black/5 bg-white lg:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-ink transition hover:bg-neutral-100"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={whatsappLink}
                target="_blank"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
              >
                Contact on WhatsApp
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="hidden border-t border-black/10 lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-neutral-600 sm:px-6 lg:px-8">
          {topCategories.map((category) => (
            <span key={category} className="whitespace-nowrap">
              {category}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
