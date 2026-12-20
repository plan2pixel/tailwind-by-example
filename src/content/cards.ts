import { dedent, type Chapter } from "./types";

export const cards: Chapter = {
  slug: "cards",
  number: 3,
  title: "Cards",
  emoji: "🃏",
  summary: "Boxes that group content: profiles, prices, stats and media.",
  examples: [
    {
      id: "simple",
      title: "A simple card",
      intro: "A white box, some padding, rounded corners and a soft shadow. This one pattern covers most cards on the web.",
      stage: "soft",
      code: dedent(`
        <div class="max-w-sm rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-900/5 dark:bg-slate-800 dark:ring-white/10">
          <h3 class="text-lg font-semibold text-slate-900 dark:text-white">Weekly report</h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">Your projects were played 1,204 times this week. That's 18% more than last week.</p>
          <a href="#" class="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">See details →</a>
        </div>
      `),
      tip: "ring-1 with a very faint colour gives a crisp edge that still looks good on white.",
    },
    {
      id: "profile",
      title: "Profile card",
      intro: "A gradient circle stands in for a photo. text-center and mx-auto centre everything in the card.",
      stage: "soft",
      code: dedent(`
        <div class="w-64 rounded-2xl bg-white p-6 text-center shadow-lg dark:bg-slate-800">
          <div class="mx-auto grid size-20 place-items-center rounded-full bg-linear-to-br from-orange-400 to-pink-600 text-2xl font-bold text-white">AK</div>
          <h3 class="mt-4 font-semibold text-slate-900 dark:text-white">Alex Kim</h3>
          <p class="text-sm text-slate-500 dark:text-slate-400">Game maker · 12 projects</p>
          <button class="mt-4 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900">Follow</button>
        </div>
      `),
    },
    {
      id: "pricing",
      title: "Pricing card",
      intro: "A list with ✓ marks, a big price and a full width button. The badge sits on the corner with absolute positioning.",
      stage: "soft",
      code: dedent(`
        <div class="relative w-72 rounded-2xl border-2 border-violet-500 bg-white p-6 dark:bg-slate-900">
          <span class="absolute -top-3 right-6 rounded-full bg-violet-500 px-3 py-0.5 text-xs font-bold tracking-wide text-white uppercase">Popular</span>
          <h3 class="font-semibold text-violet-600 dark:text-violet-400">Pro</h3>
          <p class="mt-2 flex items-baseline gap-1">
            <span class="text-4xl font-extrabold text-slate-900 dark:text-white">£8</span>
            <span class="text-slate-500">/month</span>
          </p>
          <ul class="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>✓ Unlimited projects</li>
            <li>✓ Custom domains</li>
            <li>✓ Priority support</li>
          </ul>
          <button class="mt-6 w-full rounded-lg bg-violet-600 py-2.5 font-semibold text-white hover:bg-violet-500">Get started</button>
        </div>
      `),
      tip: "relative on the card and absolute on the badge lets you place the badge anywhere on the card's edge.",
    },
    {
      id: "media",
      title: "Card with a picture",
      intro: "overflow-hidden clips the picture to the rounded corners. A coloured gradient stands in for a photo here.",
      stage: "soft",
      code: dedent(`
        <article class="w-72 overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-slate-800">
          <div class="h-36 bg-linear-to-tr from-cyan-400 via-sky-500 to-indigo-600"></div>
          <div class="p-5">
            <span class="text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">Tutorial</span>
            <h3 class="mt-1 line-clamp-2 font-bold text-slate-900 dark:text-white">Build a bouncing ball game with Matter.js in under an hour</h3>
            <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">8 min read</p>
          </div>
        </article>
      `),
      tip: "line-clamp-2 cuts long titles to two lines and adds … at the end.",
    },
    {
      id: "stats",
      title: "Stat cards in a row",
      intro: "A grid of small cards. The coloured number draws the eye, and the small label explains it.",
      stage: "soft",
      code: dedent(`
        <div class="grid grid-cols-3 gap-3">
          <div class="rounded-xl bg-white p-4 dark:bg-slate-800">
            <p class="text-xs text-slate-500 dark:text-slate-400">Plays</p>
            <p class="text-2xl font-bold text-slate-900 dark:text-white">12.4k</p>
            <p class="text-xs font-medium text-emerald-600">▲ 18%</p>
          </div>
          <div class="rounded-xl bg-white p-4 dark:bg-slate-800">
            <p class="text-xs text-slate-500 dark:text-slate-400">Likes</p>
            <p class="text-2xl font-bold text-slate-900 dark:text-white">860</p>
            <p class="text-xs font-medium text-emerald-600">▲ 4%</p>
          </div>
          <div class="rounded-xl bg-white p-4 dark:bg-slate-800">
            <p class="text-xs text-slate-500 dark:text-slate-400">Reports</p>
            <p class="text-2xl font-bold text-slate-900 dark:text-white">2</p>
            <p class="text-xs font-medium text-rose-600">▼ 1</p>
          </div>
        </div>
      `),
    },
  ],
};
