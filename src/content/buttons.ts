import { dedent, type Chapter } from "./types";

export const buttons: Chapter = {
  slug: "buttons",
  number: 2,
  title: "Buttons",
  emoji: "🔘",
  summary: "Solid, outline, pill and loading buttons, with hover, focus and pressed states.",
  examples: [
    {
      id: "primary",
      title: "A solid button",
      intro: "Colour, padding and rounded corners make a button. hover: changes the colour under the mouse, and focus-visible: shows a ring for keyboard users.",
      code: dedent(`
        <button class="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-700">
          Save changes
        </button>
      `),
      tip: "Press Tab to move to the button and see the focus ring.",
    },
    {
      id: "variants",
      title: "Solid, outline and ghost",
      intro: "Three looks for three levels of importance. The outline style uses a border, and the ghost style only shows a background on hover.",
      code: dedent(`
        <div class="flex flex-wrap gap-3">
          <button class="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-500">Solid</button>
          <button class="rounded-lg border border-emerald-600 px-4 py-2 font-medium text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950">Outline</button>
          <button class="rounded-lg px-4 py-2 font-medium text-emerald-700 hover:bg-emerald-100 dark:text-emerald-400 dark:hover:bg-emerald-900/50">Ghost</button>
          <button class="cursor-not-allowed rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-400 dark:bg-slate-800 dark:text-slate-500" disabled>Disabled</button>
        </div>
      `),
    },
    {
      id: "pill",
      title: "Pill button with an icon",
      intro: "rounded-full makes a pill. inline-flex with items-center and gap-2 lines the icon up neatly next to the text.",
      code: dedent(`
        <button class="inline-flex items-center gap-2 rounded-full bg-slate-900 py-2 pr-5 pl-3 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
          <span class="grid size-6 place-items-center rounded-full bg-pink-500 text-white">♥</span>
          Add to favourites
        </button>
      `),
    },
    {
      id: "loading",
      title: "Loading button",
      intro: "animate-spin turns any element into a spinner. Here it's a circle with one transparent side.",
      code: dedent(`
        <button class="inline-flex items-center gap-3 rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white opacity-90" disabled>
          <span class="size-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
          Uploading…
        </button>
      `),
    },
    {
      id: "group",
      title: "Button group",
      intro: "Put buttons side by side with no gap, round only the outside corners, and use -ml-px so the borders overlap instead of doubling up.",
      code: dedent(`
        <div class="inline-flex">
          <button class="rounded-l-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-white">Day</button>
          <button class="-ml-px border border-slate-300 bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:border-slate-600 dark:bg-white dark:text-slate-900">Week</button>
          <button class="-ml-px rounded-r-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-white">Month</button>
        </div>
      `),
    },
  ],
};
