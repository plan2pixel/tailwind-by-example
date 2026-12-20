import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChapterList from "@/components/ChapterList";
import { DoneButton } from "@/components/DoneTick";
import Example from "@/components/Example";
import { chapters, getChapter } from "@/content";

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getChapter((await params).slug);
  return { title: c ? `${c.title} · Tailwind by Example` : "Tailwind by Example" };
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const chapter = getChapter((await params).slug);
  if (!chapter) notFound();
  const i = chapters.indexOf(chapter);
  const prev = chapters[i - 1];
  const next = chapters[i + 1];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:grid lg:grid-cols-[220px_1fr] lg:gap-10">
      <aside className="pt-4 lg:sticky lg:top-16 lg:self-start lg:pt-8">
        <ChapterList current={chapter.slug} />
      </aside>

      <main className="min-w-0 pt-6 lg:pt-8">
        <p className="font-mono text-sm font-semibold text-teal-700">Chapter {chapter.number} of {chapters.length}</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
          <span aria-hidden>{chapter.emoji}</span> {chapter.title}
        </h1>
        <p className="mt-2 max-w-2xl text-lg text-stone-600">{chapter.summary}</p>

        <ol className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {chapter.examples.map((e, n) => (
            <li key={e.id}>
              <a href={`#${e.id}`} className="text-stone-500 hover:text-teal-800 hover:underline">{chapter.number}.{n + 1} {e.title}</a>
            </li>
          ))}
        </ol>

        <div className="mt-8 space-y-8">
          {chapter.examples.map((e, n) => (
            <Example key={e.id} data={e} label={`${chapter.number}.${n + 1}`} />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <DoneButton slug={chapter.slug} />
          <div className="flex gap-2">
            {prev && <Link href={`/learn/${prev.slug}/`} className="rounded-xl px-4 py-3 font-semibold text-stone-700 ring-1 ring-stone-300 hover:bg-stone-50">← {prev.title}</Link>}
            {next ? (
              <Link href={`/learn/${next.slug}/`} className="rounded-xl bg-stone-900 px-4 py-3 font-semibold text-white hover:bg-stone-700">{next.title} →</Link>
            ) : (
              <Link href="/" className="rounded-xl bg-stone-900 px-4 py-3 font-semibold text-white hover:bg-stone-700">Back to the start 🎉</Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
