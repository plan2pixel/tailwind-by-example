import { dedent, type Chapter } from "./types";

export const effects: Chapter = {
  slug: "effects",
  number: 9,
  title: "Effects and motion",
  emoji: "✨",
  summary: "Transitions, hover effects, animations, gradients, shadows and dark mode.",
  examples: [
    {
      id: "transition",
      title: "Smooth hover effects",
      intro: "transition with duration- makes changes glide instead of snap. Hover over each box.",
      code: dedent(`
        <div class="flex flex-wrap gap-4">
          <div class="grid size-24 place-items-center rounded-2xl bg-indigo-500 text-sm font-semibold text-white transition duration-300 hover:scale-110">scale</div>
          <div class="grid size-24 place-items-center rounded-2xl bg-pink-500 text-sm font-semibold text-white transition duration-300 hover:rotate-12">rotate</div>
          <div class="grid size-24 place-items-center rounded-2xl bg-amber-500 text-sm font-semibold text-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">lift</div>
          <div class="grid size-24 place-items-center rounded-2xl bg-emerald-500 text-sm font-semibold text-white transition duration-500 ease-out hover:rounded-[3rem] hover:bg-emerald-700">morph</div>
        </div>
      `),
      tip: "On a phone, tap a box. Touch screens show the hover state while you hold your finger down.",
    },
    {
      id: "group",
      title: "Hover the parent, change the child",
      intro: "Add group to the parent. Then group-hover: on any child reacts when the mouse is anywhere over the parent.",
      stage: "soft",
      code: dedent(`
        <a href="#" class="group block max-w-xs rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-lg dark:bg-slate-800">
          <div class="flex items-center justify-between">
            <h3 class="font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">Read the docs</h3>
            <span class="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600">→</span>
          </div>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Everything you need to start using Tailwind.</p>
        </a>
      `),
    },
    {
      id: "animate",
      title: "Built in animations",
      intro: "Four animations come ready to use: spin, ping, pulse and bounce. motion-safe: only runs them for people who haven't asked for less motion.",
      code: dedent(`
        <div class="flex items-center gap-8">
          <div class="size-8 motion-safe:animate-spin rounded-md bg-sky-500"></div>
          <span class="relative flex size-4">
            <span class="absolute inline-flex size-full motion-safe:animate-ping rounded-full bg-rose-400 opacity-75"></span>
            <span class="relative inline-flex size-4 rounded-full bg-rose-500"></span>
          </span>
          <div class="size-8 motion-safe:animate-pulse rounded-full bg-violet-500"></div>
          <div class="size-8 motion-safe:animate-bounce rounded-full bg-amber-500"></div>
        </div>
      `),
    },
    {
      id: "gradient",
      title: "Gradients and coloured shadows",
      intro: "bg-linear-to-r with from-, via- and to- makes a gradient. shadow- can take a colour too, which gives a soft glow.",
      code: dedent(`
        <div class="flex flex-wrap items-center gap-6 p-2">
          <button class="rounded-xl bg-linear-to-r from-fuchsia-500 via-pink-500 to-orange-400 px-6 py-3 font-bold text-white shadow-lg shadow-pink-500/40 transition hover:shadow-xl hover:shadow-pink-500/50">Gradient button</button>
          <h2 class="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-4xl font-black text-transparent">Shiny text</h2>
        </div>
      `),
      tip: "bg-clip-text with text-transparent shows the gradient through the letters.",
    },
    {
      id: "dark",
      title: "Dark mode",
      intro: "dark: classes only apply in dark mode. Press the Dark button above this preview to switch the preview between light and dark.",
      stage: "plain",
      code: dedent(`
        <div class="max-w-sm rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
          <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Tonight's high score</p>
          <p class="mt-1 text-4xl font-black text-slate-900 dark:text-white">48,210</p>
          <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">Set by <span class="font-semibold text-indigo-600 dark:text-indigo-400">@pixelkid</span> in Bin Catch.</p>
        </div>
      `),
      tip: "Every example on this site has dark: classes, so try the Dark button on any of them.",
    },
  ],
};
