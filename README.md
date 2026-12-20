# Tailwind by Example

Learn Tailwind CSS by looking at real examples. 45 ready made pieces of a website in 9 chapters: the basics, buttons, cards, forms, navigation, layout, responsive design, alerts and effects.

![Tailwind by Example](docs/screenshot.png)

## How it works

- Every example runs live on the page. Switch any preview between light and dark mode, or drag it narrower to try container queries.
- Tap any yellow class in the code and a plain English explanation appears underneath, including what its `hover:`, `md:` or `dark:` prefix means.
- Switch the code between plain HTML and React / Next.js (`className`, `htmlFor` and so on), then copy it.
- Mark chapters as done. Progress is saved in your browser with `localStorage`.

## Run it yourself

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

The site is a Next.js static export, deployed to GitHub Pages by `.github/workflows/pages.yml`. The workflow sets `BASE_PATH` to the repo name so links work under `plan2pixel.github.io/tailwind-by-example/`.

## Where things live

- `src/content/` holds the chapters and examples. Each example is an HTML string, so adding one is just adding an object.
- `src/lib/explain.ts` turns a class name like `md:hover:bg-sky-500/50` into an explanation.
- `src/components/Example.tsx` draws the preview, the clickable code and the explanation panel.

Made with AI (Claude) for [Tinkerbin](https://tinkerbin.co.uk). Built with Next.js 16 and Tailwind CSS 4.

## Licence

MIT
