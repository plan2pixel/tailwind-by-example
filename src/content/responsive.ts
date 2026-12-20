import { dedent, type Chapter } from "./types";

export const responsive: Chapter = {
  slug: "responsive",
  number: 7,
  title: "Responsive design",
  emoji: "📱",
  summary: "Make one design work on phones, tablets and big screens.",
  examples: [
    {
      id: "breakpoints",
      title: "Mobile first breakpoints",
      intro: "Classes with no prefix apply everywhere. sm:, md: and lg: apply from that screen width upwards. So you design for phones first, then add changes for bigger screens.",
      code: dedent(`
        <div class="rounded-xl bg-rose-500 p-4 text-center font-bold text-white sm:bg-amber-500 md:bg-emerald-500 lg:bg-sky-500">
          <span class="sm:hidden">Phone (under 640px)</span>
          <span class="hidden sm:inline md:hidden">sm: 640px and up</span>
          <span class="hidden md:inline lg:hidden">md: 768px and up</span>
          <span class="hidden lg:inline">lg: 1024px and up</span>
        </div>
      `),
      tip: "Make your browser window narrower and wider to watch the colour change. These prefixes follow the size of the whole screen.",
    },
    {
      id: "stack",
      title: "Stack on phones, row on bigger screens",
      intro: "flex-col stacks things on small screens. sm:flex-row turns them into a row once there's room.",
      stage: "soft",
      code: dedent(`
        <div class="flex flex-col gap-4 rounded-2xl bg-white p-5 sm:flex-row sm:items-center dark:bg-slate-800">
          <div class="h-28 rounded-xl bg-linear-to-br from-violet-500 to-fuchsia-500 sm:h-24 sm:w-32 sm:shrink-0"></div>
          <div>
            <h3 class="font-bold text-slate-900 dark:text-white">Paper Plane</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300">Hold to climb, let go to glide. How far can you fly before the clouds catch you?</p>
          </div>
        </div>
      `),
    },
    {
      id: "grid-cols",
      title: "A grid that adds columns",
      intro: "One column on phones, two on small screens and four on large ones. This is how most galleries and product lists are built.",
      code: dedent(`
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div class="h-20 rounded-xl bg-teal-400"></div>
          <div class="h-20 rounded-xl bg-teal-500"></div>
          <div class="h-20 rounded-xl bg-teal-600"></div>
          <div class="h-20 rounded-xl bg-teal-700"></div>
        </div>
      `),
    },
    {
      id: "container",
      title: "Container queries",
      intro: "@container marks a box, and @md: or @lg: react to that box's width instead of the screen's. Great for cards that sit in sidebars and main columns.",
      code: dedent(`
        <div class="@container rounded-xl border-2 border-dashed border-slate-300 p-3 dark:border-slate-600">
          <div class="flex flex-col gap-3 rounded-lg bg-orange-100 p-4 @md:flex-row @md:items-center dark:bg-orange-900/40">
            <div class="size-12 shrink-0 rounded-full bg-orange-500"></div>
            <p class="text-sm text-orange-900 dark:text-orange-100">Drag the handle on the right of this preview. At 28rem (448px) wide the circle moves beside the text.</p>
          </div>
        </div>
      `),
      tip: "This preview box can be resized. Drag its bottom right corner.",
    },
    {
      id: "type",
      title: "Text that grows with the screen",
      intro: "Bigger headings on bigger screens, and wider padding too. Small changes like this make a page feel designed for every size.",
      code: dedent(`
        <header class="rounded-2xl bg-slate-900 px-5 py-8 text-white sm:px-10 sm:py-12">
          <p class="text-xs font-semibold tracking-widest text-sky-400 uppercase sm:text-sm">Tinkerbin</p>
          <h1 class="mt-2 text-3xl font-black sm:text-5xl lg:text-6xl">Make it. Share it.</h1>
          <p class="mt-3 max-w-md text-slate-300 sm:text-lg">Small projects, made for fun, ready to play in your browser.</p>
        </header>
      `),
    },
  ],
};
