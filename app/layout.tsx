import type { Metadata } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";

import "./globals.css";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "700"]
});

const sans = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Brands Mandi Bareilly | Premium Surplus Clothing",
  description:
    "Modern surplus fashion website for Brands Mandi Bareilly. Explore premium affordable clothing, curated drops, and WhatsApp-first catalogue shopping.",
  metadataBase: new URL("https://brandsmandi.example.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <div className="page-shell">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </div>
      </body>
    </html>
  );
}
