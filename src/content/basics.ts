import { dedent, type Chapter } from "./types";

export const basics: Chapter = {
  slug: "basics",
  number: 1,
  title: "The basics",
  emoji: "🧱",
  summary: "Text, colour, spacing, borders and sizes. The five things almost every element uses.",
  examples: [
    {
      id: "text",
      title: "Text size and weight",
      intro: "Sizes go from text-xs to text-9xl. Weights go from font-thin to font-black. Mix them to build a heading, a subheading and body text.",
      code: dedent(`
        <div>
          <h1 class="text-3xl font-bold text-slate-900 dark:text-white">Hello, Tailwind</h1>
          <p class="mt-1 text-lg font-medium text-slate-500 dark:text-slate-400">A heading, a subheading and some body text</p>
          <p class="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Every class does one small job. You build a design by stacking them
            together, right in your HTML.
          </p>
        </div>
      `),
      tip: "leading-relaxed adds space between lines, which makes long text easier to read.",
    },
    {
      id: "colour",
      title: "Colours and shades",
      intro: "Every colour comes in shades from 50 (palest) to 950 (darkest). Use bg- for backgrounds and text- for text.",
      code: dedent(`
        <div class="flex flex-wrap gap-2">
          <span class="rounded-md bg-sky-100 px-3 py-1 text-sky-800">sky 100</span>
          <span class="rounded-md bg-sky-300 px-3 py-1 text-sky-900">sky 300</span>
          <span class="rounded-md bg-sky-500 px-3 py-1 text-white">sky 500</span>
          <span class="rounded-md bg-sky-700 px-3 py-1 text-white">sky 700</span>
          <span class="rounded-md bg-sky-900 px-3 py-1 text-sky-100">sky 900</span>
          <span class="rounded-md bg-rose-500/20 px-3 py-1 text-rose-700 dark:text-rose-300">rose 500 at 20%</span>
        </div>
      `),
      tip: "Add /20, /50 or any number after a colour to make it see-through.",
    },
    {
      id: "spacing",
      title: "Padding and margin",
      intro: "p- is space inside the box, m- is space outside it. Each step is 4 pixels, so p-4 is 16px. Add x, y, t, r, b or l to pick sides.",
      code: dedent(`
        <div class="bg-amber-100 p-2 dark:bg-amber-900/40">
          <div class="m-4 bg-amber-300 p-6 dark:bg-amber-600">
            <div class="bg-white px-8 py-2 text-center dark:bg-slate-900 dark:text-white">px-8 py-2</div>
          </div>
        </div>
      `),
      tip: "The yellow bands show the space. The outer box has p-2, and the middle box has m-4 around it and p-6 inside it.",
    },
    {
      id: "borders",
      title: "Borders and rounded corners",
      intro: "border adds a 1px line, and border-2 or border-4 makes it thicker. rounded- sets how round the corners are, all the way to rounded-full.",
      code: dedent(`
        <div class="flex flex-wrap items-center gap-4">
          <div class="size-16 border border-slate-400"></div>
          <div class="size-16 rounded-lg border-2 border-indigo-500"></div>
          <div class="size-16 rounded-2xl border-4 border-dashed border-emerald-500"></div>
          <div class="size-16 rounded-full border-4 border-pink-500 bg-pink-100"></div>
          <div class="h-16 w-28 rounded-t-3xl border-b-4 border-orange-500 bg-orange-100"></div>
        </div>
      `),
    },
    {
      id: "sizes",
      title: "Width, height and max width",
      intro: "w- and h- use the same 4px steps, or fractions like w-1/2. max-w- stops things like paragraphs from getting too wide.",
      code: dedent(`
        <div class="space-y-2">
          <div class="w-24 rounded bg-violet-500 p-2 text-xs text-white">w-24</div>
          <div class="w-1/2 rounded bg-violet-500 p-2 text-xs text-white">w-1/2</div>
          <div class="w-full rounded bg-violet-500 p-2 text-xs text-white">w-full</div>
          <p class="max-w-xs rounded bg-violet-100 p-2 text-xs text-violet-900">max-w-xs keeps this text from stretching across the whole page, however wide the screen is.</p>
        </div>
      `),
      tip: "size-16 sets the width and height together.",
    },
  ],
};
