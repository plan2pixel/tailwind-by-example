import { dedent, type Chapter } from "./types";

export const layout: Chapter = {
  slug: "layout",
  number: 6,
  title: "Layout with flex and grid",
  emoji: "📐",
  summary: "Rows, columns, centring and grids. How to put things where you want them.",
  examples: [
    {
      id: "flex-row",
      title: "A row with flex",
      intro: "flex puts children in a row. gap- spaces them out, and items-center lines them up through the middle.",
      code: dedent(`
        <div class="flex items-center gap-3 rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <div class="size-10 rounded-lg bg-rose-400"></div>
          <div class="size-14 rounded-lg bg-amber-400"></div>
          <div class="size-8 rounded-lg bg-emerald-400"></div>
          <div class="size-12 rounded-lg bg-sky-400"></div>
        </div>
      `),
      tip: "Try reading items-start, items-end or items-stretch in the class list to see the other ways to line things up.",
    },
    {
      id: "justify",
      title: "Spacing things out with justify",
      intro: "justify- decides where the free space goes along the row: at the start, the end, the centre, or between the items.",
      code: dedent(`
        <div class="space-y-2 text-xs font-semibold text-white">
          <div class="flex justify-start gap-2 rounded-lg bg-slate-100 p-2 dark:bg-slate-800"><span class="rounded bg-indigo-500 px-3 py-1">A</span><span class="rounded bg-indigo-500 px-3 py-1">B</span><span class="rounded bg-indigo-500 px-3 py-1">start</span></div>
          <div class="flex justify-center gap-2 rounded-lg bg-slate-100 p-2 dark:bg-slate-800"><span class="rounded bg-indigo-500 px-3 py-1">A</span><span class="rounded bg-indigo-500 px-3 py-1">B</span><span class="rounded bg-indigo-500 px-3 py-1">center</span></div>
          <div class="flex justify-end gap-2 rounded-lg bg-slate-100 p-2 dark:bg-slate-800"><span class="rounded bg-indigo-500 px-3 py-1">A</span><span class="rounded bg-indigo-500 px-3 py-1">B</span><span class="rounded bg-indigo-500 px-3 py-1">end</span></div>
          <div class="flex justify-between rounded-lg bg-slate-100 p-2 dark:bg-slate-800"><span class="rounded bg-indigo-500 px-3 py-1">A</span><span class="rounded bg-indigo-500 px-3 py-1">B</span><span class="rounded bg-indigo-500 px-3 py-1">between</span></div>
        </div>
      `),
    },
    {
      id: "grow",
      title: "Let one item fill the space",
      intro: "flex-1 tells an item to take all the space that's left. shrink-0 stops the avatar from getting squashed.",
      code: dedent(`
        <div class="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
          <div class="size-10 shrink-0 rounded-full bg-linear-to-br from-lime-400 to-emerald-600"></div>
          <div class="min-w-0 flex-1">
            <p class="truncate font-semibold text-slate-900 dark:text-white">Sam left a comment on your project</p>
            <p class="truncate text-sm text-slate-500">"This is brilliant, how did you make the physics so bouncy?"</p>
          </div>
          <span class="shrink-0 text-xs text-slate-400">2m</span>
        </div>
      `),
      tip: "min-w-0 lets the middle part shrink so truncate can cut the text with … instead of pushing the time off the edge.",
    },
    {
      id: "grid",
      title: "A grid of columns",
      intro: "grid-cols-3 makes three equal columns. col-span-2 lets an item stretch across two of them.",
      code: dedent(`
        <div class="grid grid-cols-3 gap-2 text-sm font-semibold text-white">
          <div class="col-span-2 rounded-lg bg-fuchsia-500 p-4">col-span-2</div>
          <div class="rounded-lg bg-fuchsia-400 p-4">1</div>
          <div class="rounded-lg bg-fuchsia-400 p-4">1</div>
          <div class="rounded-lg bg-fuchsia-400 p-4">1</div>
          <div class="rounded-lg bg-fuchsia-400 p-4">1</div>
          <div class="col-span-3 rounded-lg bg-fuchsia-600 p-4">col-span-3</div>
        </div>
      `),
    },
    {
      id: "centre",
      title: "Centre anything",
      intro: "The famous question: how do I centre a div? grid with place-items-center does it in two classes, both ways at once.",
      code: dedent(`
        <div class="grid h-48 place-items-center rounded-xl bg-[radial-gradient(circle,#cbd5e1_1px,transparent_1px)] bg-size-[16px_16px] dark:bg-[radial-gradient(circle,#334155_1px,transparent_1px)]">
          <div class="rounded-xl bg-white px-6 py-4 font-semibold shadow-lg dark:bg-slate-800 dark:text-white">I'm in the middle 🎯</div>
        </div>
      `),
      tip: "The square brackets are arbitrary values. They let you use any CSS value Tailwind doesn't have a class for, like this dotted background.",
    },
  ],
};
