import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — Predictable childcare and nights off`,
  description: site.description,
  openGraph: { title: `${site.name} — Predictable childcare and nights off`, description: site.description, url: site.url, siteName: site.name, type: "website" },
};
export const viewport: Viewport = { themeColor: "#FAF6EF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
