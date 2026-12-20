"use client";

import Link from "next/link";
import { chapters } from "@/content";
import { useDone } from "@/lib/progress";

/** Sidebar on large screens, a scrolling row of chips on small ones. */
export default function ChapterList({ current }: { current: string }) {
  const { done } = useDone();
  return (
    <nav aria-label="Chapters">
      <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:pb-0">
        {chapters.map((c) => {
          const active = c.slug === current;
          return (
            <li key={c.slug} className="shrink-0">
              <Link
                href={`/learn/${c.slug}/`}
                aria-current={active ? "page" : undefined}
                className={
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors " +
                  (active
                    ? "bg-stone-900 font-semibold text-white"
                    : "bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-100 lg:bg-transparent lg:ring-0")
                }
              >
                <span aria-hidden>{c.emoji}</span>
                <span>{c.title}</span>
                {done.includes(c.slug) && <span className={"ml-auto text-xs " + (active ? "text-teal-300" : "text-teal-700")}>✓</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
