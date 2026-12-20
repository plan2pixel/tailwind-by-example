import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tailwind by Example",
  description: "Learn Tailwind CSS from 45 real examples. Tap any class to see what it does.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH}/favicon.svg` },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f7f5f2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen font-sans text-stone-900 antialiased">
        <header className="sticky top-0 z-20 border-b border-stone-200 bg-[#f7f5f2]/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <Link href="/" className="flex items-center gap-2 font-black tracking-tight">
              <span className="grid size-8 place-items-center rounded-lg bg-stone-900 font-mono text-sm text-teal-300">tw</span>
              <span>Tailwind by Example</span>
            </Link>
            <nav className="flex items-center gap-1 text-sm font-medium">
              <Link href="/#chapters" className="rounded-lg px-3 py-1.5 text-stone-600 hover:bg-stone-200/60 hover:text-stone-900">Chapters</Link>
              <Link href="/learn/basics/" className="hidden rounded-lg bg-stone-900 px-3 py-1.5 text-white hover:bg-stone-700 sm:block">Start</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="mt-16 border-t border-stone-200">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-stone-500 sm:px-6">
            Made with AI (Claude) for Tinkerbin. Uses Tailwind CSS v4 and Next.js. The full Tailwind docs live at tailwindcss.com/docs.
          </div>
        </footer>
      </body>
    </html>
  );
}
