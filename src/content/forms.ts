import { dedent, type Chapter } from "./types";

export const forms: Chapter = {
  slug: "forms",
  number: 4,
  title: "Forms",
  emoji: "📝",
  summary: "Inputs, error messages, checkboxes, toggle switches and a full sign up form.",
  examples: [
    {
      id: "input",
      title: "Text input with a label",
      intro: "block on the label puts it on its own line. focus: classes change the border and add a ring when you click into the box.",
      code: dedent(`
        <div class="max-w-xs">
          <label for="name" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Your name</label>
          <input id="name" type="text" placeholder="Ada Lovelace" class="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-white">
        </div>
      `),
      tip: "placeholder: styles the grey hint text inside the box.",
    },
    {
      id: "error",
      title: "Input with an error",
      intro: "Swap the colours to red and add a message underneath. aria-invalid tells screen readers about the error too.",
      code: dedent(`
        <div class="max-w-xs">
          <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
          <input id="email" type="email" value="ada@" aria-invalid="true" class="mt-1 block w-full rounded-lg border border-rose-500 bg-rose-50 px-3 py-2 text-rose-900 focus:ring-2 focus:ring-rose-500/30 focus:outline-none dark:bg-rose-950/40 dark:text-rose-200">
          <p class="mt-1 text-sm text-rose-600 dark:text-rose-400">That email address is missing its ending.</p>
        </div>
      `),
    },
    {
      id: "checkbox",
      title: "Checkbox and toggle switch",
      intro: "accent- colours a real checkbox. The switch hides a checkbox with sr-only and uses peer-checked: to slide the knob when it's ticked.",
      code: dedent(`
        <div class="space-y-4">
          <label class="flex items-center gap-2 text-slate-800 dark:text-slate-200">
            <input type="checkbox" checked class="size-4 accent-indigo-600">
            Email me when someone comments
          </label>
          <label class="flex cursor-pointer items-center gap-3 text-slate-800 dark:text-slate-200">
            <span class="relative">
              <input type="checkbox" class="peer sr-only">
              <span class="block h-6 w-11 rounded-full bg-slate-300 transition-colors peer-checked:bg-emerald-500 dark:bg-slate-600"></span>
              <span class="absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5"></span>
            </span>
            Dark mode
          </label>
        </div>
      `),
      tip: "Click the switch. peer marks the checkbox, and peer-checked: on the siblings reacts when it's ticked. No JavaScript needed.",
    },
    {
      id: "select",
      title: "Select and text area",
      intro: "The same border, padding and focus classes work on every kind of field, so a whole form looks consistent.",
      code: dedent(`
        <div class="grid max-w-sm gap-3">
          <select class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-white">
            <option>Game</option>
            <option>Website</option>
            <option>Tool</option>
          </select>
          <textarea rows="3" placeholder="Tell people about your project" class="resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500/30 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-white"></textarea>
        </div>
      `),
    },
    {
      id: "signup",
      title: "A sign up form",
      intro: "Put it all together. space-y-4 spaces the fields evenly, and the two name fields share a row with grid-cols-2.",
      stage: "soft",
      code: dedent(`
        <form class="max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow-md dark:bg-slate-800">
          <h3 class="text-xl font-bold text-slate-900 dark:text-white">Create an account</h3>
          <div class="grid grid-cols-2 gap-3">
            <input placeholder="First name" class="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-900 dark:text-white">
            <input placeholder="Last name" class="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-900 dark:text-white">
          </div>
          <input type="email" placeholder="Email" class="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-900 dark:text-white">
          <input type="password" placeholder="Password" class="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-900 dark:text-white">
          <button class="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-500">Sign up</button>
          <p class="text-center text-xs text-slate-500">Already have one? <a href="#" class="font-semibold text-indigo-600 dark:text-indigo-400">Log in</a></p>
        </form>
      `),
    },
  ],
};
