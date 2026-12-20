import { dedent, type Chapter } from "./types";

export const feedback: Chapter = {
  slug: "feedback",
  number: 8,
  title: "Alerts and status",
  emoji: "🔔",
  summary: "Badges, alerts, progress bars, loading skeletons and toasts.",
  examples: [
    {
      id: "badges",
      title: "Badges",
      intro: "Small pills for labels and status. A tinted background with a darker text of the same colour always reads well.",
      code: dedent(`
        <div class="flex flex-wrap gap-2">
          <span class="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">Live</span>
          <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">In review</span>
          <span class="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">Removed</span>
          <span class="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-600 dark:text-slate-300">
            <span class="size-1.5 rounded-full bg-sky-500"></span> New
          </span>
        </div>
      `),
    },
    {
      id: "alert",
      title: "Alert box",
      intro: "A coloured stripe on the left with border-l-4, an icon and a message. Change the colour for success, warning or danger.",
      code: dedent(`
        <div class="space-y-3">
          <div class="flex gap-3 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-4 dark:bg-emerald-500/10">
            <span>✅</span>
            <p class="text-sm text-emerald-900 dark:text-emerald-200"><strong class="font-semibold">Published!</strong> Your project is live on the site.</p>
          </div>
          <div class="flex gap-3 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-4 dark:bg-amber-500/10">
            <span>⚠️</span>
            <p class="text-sm text-amber-900 dark:text-amber-200"><strong class="font-semibold">Heads up.</strong> Your demo link doesn't allow framing yet.</p>
          </div>
        </div>
      `),
    },
    {
      id: "progress",
      title: "Progress bar",
      intro: "A grey track with a coloured bar inside. The bar's width is the progress, here set with an arbitrary value w-[68%].",
      code: dedent(`
        <div class="max-w-sm">
          <div class="mb-1 flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
            <span>Uploading</span><span>68%</span>
          </div>
          <div class="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div class="h-full w-[68%] rounded-full bg-linear-to-r from-sky-500 to-indigo-500"></div>
          </div>
        </div>
      `),
    },
    {
      id: "skeleton",
      title: "Loading skeleton",
      intro: "Grey shapes where the content will be, gently pulsing with animate-pulse. It feels faster than a spinner.",
      code: dedent(`
        <div class="flex max-w-sm animate-pulse gap-4 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
          <div class="size-12 rounded-full bg-slate-200 dark:bg-slate-700"></div>
          <div class="flex-1 space-y-3 py-1">
            <div class="h-3 w-3/4 rounded bg-slate-200 dark:bg-slate-700"></div>
            <div class="h-3 rounded bg-slate-200 dark:bg-slate-700"></div>
            <div class="h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-700"></div>
          </div>
        </div>
      `),
    },
    {
      id: "toast",
      title: "Toast message",
      intro: "A dark floating box with a shadow. In a real app you'd use fixed bottom-4 right-4 to pin it to the corner of the screen.",
      stage: "soft",
      code: dedent(`
        <div class="flex max-w-sm items-center gap-3 rounded-xl bg-slate-900 py-3 pr-3 pl-4 text-sm text-white shadow-2xl dark:bg-white dark:text-slate-900">
          <span class="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-xs text-white">✓</span>
          <p class="flex-1">Link copied to your clipboard</p>
          <button class="rounded-md px-2 py-1 font-semibold text-sky-400 hover:bg-white/10 dark:text-sky-600 dark:hover:bg-slate-100">Undo</button>
        </div>
      `),
    },
  ],
};
