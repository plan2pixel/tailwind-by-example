import Link from "next/link";
import Example from "@/components/Example";
import { DoneCount, DoneTick } from "@/components/DoneTick";
import { chapters, exampleCount } from "@/content";
import { buttons } from "@/content/buttons";

export default function Home() {
  const demo = buttons.examples[0];
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:items-center [&>*]:min-w-0">
        <div>
          <p className="font-mono text-sm font-semibold text-teal-700">Tailwind CSS v4 · free · no sign up</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-balance sm:text-5xl">Learn Tailwind by looking at real examples</h1>
          <p className="mt-4 max-w-lg text-lg text-stone-600">
            {exampleCount} ready made pieces of a website, from buttons to sign up forms. See each one working, read the code,
            and tap any class to find out exactly what it does.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/learn/basics/" className="rounded-xl bg-stone-900 px-6 py-3 font-semibold text-white hover:bg-stone-700">Start with the basics →</Link>
            <Link href="#chapters" className="rounded-xl px-6 py-3 font-semibold text-stone-700 ring-1 ring-stone-300 hover:bg-white">See all chapters</Link>
          </div>
          <DoneCount total={chapters.length} />
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-stone-500">Try it here 👇</p>
          <Example data={demo} label="Try it" />
        </div>
      </section>

      <section className="grid gap-4 border-y border-stone-200 py-10 sm:grid-cols-3">
        {[
          ["👀", "See it", "Every example runs live on the page. Switch it to dark mode, or drag it narrower."],
          ["🔍", "Tap a class", "Each yellow class in the code explains itself in plain English."],
          ["📋", "Copy it", "Grab the HTML, or the React / Next.js version, and use it in your own project."],
        ].map(([icon, title, text]) => (
          <div key={title} className="flex gap-3">
            <span className="text-2xl" aria-hidden>{icon}</span>
            <div>
              <h2 className="font-bold">{title}</h2>
              <p className="text-sm text-stone-600">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section id="chapters" className="scroll-mt-20 py-12">
        <h2 className="text-2xl font-black tracking-tight">Chapters</h2>
        <p className="mt-1 text-stone-600">Work through them in order, or jump to whatever you need.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((c) => (
            <Link
              key={c.slug}
              href={`/learn/${c.slug}/`}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl" aria-hidden>{c.emoji}</span>
                <DoneTick slug={c.slug} />
              </div>
              <p className="mt-3 font-mono text-xs font-semibold text-teal-700">Chapter {c.number} · {c.examples.length} examples</p>
              <h3 className="mt-1 text-lg font-bold group-hover:text-teal-800">{c.title}</h3>
              <p className="mt-1 text-sm text-stone-600">{c.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
