import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";

// Default body font for BusinessOS. Exposed as the `--font-inter` CSS
// variable on <html>, then aliased to Tailwind's `font-sans` token in
// globals.css (`@theme inline { --font-sans: var(--font-inter); }`).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BusinessOS",
  description: "BusinessOS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* Persistent two-column shell: sidebar nav + main content. The
            sidebar is fixed on desktop; on small screens it collapses into
            the `MobileNav` sheet instead. */}
        <div className="flex min-h-screen flex-1 flex-col md:flex-row">
          <aside className="hidden w-64 shrink-0 border-r border-border md:flex md:flex-col">
            <Sidebar />
          </aside>
          <MobileNav />
          <div className="flex flex-1 flex-col overflow-x-hidden">
            <main className="flex-1 p-6 md:p-8">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
