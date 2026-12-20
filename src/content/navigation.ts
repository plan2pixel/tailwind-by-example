import { dedent, type Chapter } from "./types";

export const navigation: Chapter = {
  slug: "navigation",
  number: 5,
  title: "Navigation",
  emoji: "🧭",
  summary: "Nav bars, tabs, breadcrumbs, pagination and a sidebar.",
  examples: [
    {
      id: "navbar",
      title: "Top nav bar",
      intro: "justify-between pushes the logo to the left and the links to the right. The current page gets a darker colour.",
      stage: "soft",
      code: dedent(`
        <nav class="flex items-center justify-between rounded-xl bg-white px-5 py-3 shadow-sm dark:bg-slate-800">
          <a href="#" class="text-lg font-black tracking-tight text-slate-900 dark:text-white">pixel<span class="text-pink-500">.</span></a>
          <div class="flex gap-5 text-sm font-medium">
            <a href="#" class="text-slate-900 dark:text-white">Home</a>
            <a href="#" class="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Games</a>
            <a href="#" class="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">About</a>
          </div>
        </nav>
      `),
    },
    {
      id: "tabs",
      title: "Underline tabs",
      intro: "A bottom border runs under all the tabs. The active tab has a thicker coloured border, and -mb-px makes it sit on top of the grey line.",
      code: dedent(`
        <div class="flex gap-6 border-b border-slate-200 text-sm font-medium dark:border-slate-700">
          <a href="#" class="-mb-px border-b-2 border-indigo-600 pb-3 text-indigo-600 dark:text-indigo-400">Overview</a>
          <a href="#" class="-mb-px border-b-2 border-transparent pb-3 text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400">Comments</a>
          <a href="#" class="-mb-px border-b-2 border-transparent pb-3 text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400">Settings</a>
        </div>
      `),
    },
    {
      id: "breadcrumbs",
      title: "Breadcrumbs",
      intro: "A flex row with a small gap. The slashes are grey so they don't compete with the links.",
      code: dedent(`
        <nav class="flex items-center gap-2 text-sm">
          <a href="#" class="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Home</a>
          <span class="text-slate-300 dark:text-slate-600">/</span>
          <a href="#" class="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Games</a>
          <span class="text-slate-300 dark:text-slate-600">/</span>
          <span class="font-medium text-slate-900 dark:text-white">Bin Catch</span>
        </nav>
      `),
    },
    {
      id: "pagination",
      title: "Pagination",
      intro: "Square buttons made with size-9 and grid place-items-center, so the number sits right in the middle.",
      code: dedent(`
        <div class="flex gap-1">
          <a href="#" class="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">‹</a>
          <a href="#" class="grid size-9 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">1</a>
          <a href="#" class="grid size-9 place-items-center rounded-lg bg-slate-900 font-semibold text-white dark:bg-white dark:text-slate-900">2</a>
          <a href="#" class="grid size-9 place-items-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">3</a>
          <span class="grid size-9 place-items-center text-slate-400">…</span>
          <a href="#" class="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">›</a>
        </div>
      `),
    },
    {
      id: "sidebar",
      title: "Sidebar menu",
      intro: "A column of links. The active one gets a tinted background. ml-auto pushes the little count badge to the right edge.",
      stage: "soft",
      code: dedent(`
        <aside class="w-56 space-y-1 rounded-xl bg-white p-3 text-sm dark:bg-slate-800">
          <a href="#" class="flex items-center gap-3 rounded-lg bg-indigo-50 px-3 py-2 font-medium text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">🏠 Dashboard</a>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700">🎮 My projects <span class="ml-auto rounded-full bg-slate-200 px-2 text-xs dark:bg-slate-600">6</span></a>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700">💬 Comments</a>
          <a href="#" class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700">⚙️ Settings</a>
        </aside>
      `),
    },
  ],
};
