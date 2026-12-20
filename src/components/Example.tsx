"use client";

import { useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { Example as ExampleData } from "@/content/types";
import { explain } from "@/lib/explain";

type Mode = "html" | "jsx";

/** HTML to JSX: className, htmlFor and self-closing void tags. */
function toJsx(code: string): string {
  return code
    .replace(/\bclass="/g, 'className="')
    .replace(/\bfor="/g, 'htmlFor="')
    .replace(/<(input|img|br|hr)([^>]*?)\s*>/g, "<$1$2 />")
    .replace(/\brows="(\d+)"/g, "rows={$1}")
    .replace(/ checked(?=[ >])/g, " defaultChecked")
    .replace(/ value="([^"]*)"/g, ' defaultValue="$1"')
    .replace(/ aria-invalid="true"/g, " aria-invalid");
}

/** Colours tags and attributes, and turns each class into a button. */
function renderCode(code: string, mode: Mode, selected: string | null, pick: (c: string) => void): ReactNode[] {
  const out: ReactNode[] = [];
  const attr = mode === "jsx" ? "className" : "class";
  const re = new RegExp(`${attr}="([^"]*)"`, "g");
  let last = 0;
  let key = 0;
  const plain = (text: string) => {
    // Light syntax colouring for the rest: tag names and attribute names.
    const parts = text.split(/(<\/?[a-zA-Z0-9]+|\/?>|\s[a-zA-Z-]+(?==))/g);
    for (const p of parts) {
      if (!p) continue;
      if (/^<\/?[a-zA-Z0-9]+$/.test(p) || /^\/?>$/.test(p)) out.push(<span key={key++} className="text-pink-400">{p}</span>);
      else if (/^\s[a-zA-Z-]+$/.test(p)) out.push(<span key={key++} className="text-sky-300">{p}</span>);
      else out.push(<span key={key++} className="text-slate-300">{p}</span>);
    }
  };
  for (const m of code.matchAll(re)) {
    plain(code.slice(last, m.index));
    out.push(<span key={key++} className="text-sky-300">{attr}</span>);
    out.push(<span key={key++} className="text-slate-400">=&quot;</span>);
    const classes = m[1].split(" ");
    classes.forEach((c, i) => {
      out.push(
        <button
          key={key++}
          type="button"
          onClick={() => pick(c)}
          className={
            "cursor-pointer rounded-sm px-px transition-colors " +
            (selected === c ? "bg-amber-300 text-slate-950" : "text-amber-200 hover:bg-amber-300/25")
          }
        >
          {c}
        </button>,
      );
      if (i < classes.length - 1) out.push(" ");
    });
    out.push(<span key={key++} className="text-slate-400">&quot;</span>);
    last = (m.index ?? 0) + m[0].length;
  }
  plain(code.slice(last));
  return out;
}

export default function Example({ data, label }: { data: ExampleData; label: string }) {
  const [dark, setDark] = useState(false);
  const [mode, setMode] = useState<Mode>("html");
  const [selected, setSelected] = useState<string | null>(null);
  const [copyMsg, setCopyMsg] = useState("");
  const codeRef = useRef<HTMLPreElement>(null);

  const shown = mode === "jsx" ? toJsx(data.code) : data.code;
  const tokens = useMemo(() => renderCode(shown, mode, selected, setSelected), [shown, mode, selected]);
  const info = selected ? explain(selected) : null;

  // Example links and forms shouldn't navigate away from the page.
  const stopNav = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a) e.preventDefault();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shown);
      setCopyMsg("Copied!");
    } catch {
      // Clipboard access is often blocked inside embedded frames, so select the code instead.
      const sel = window.getSelection();
      if (sel && codeRef.current) {
        const range = document.createRange();
        range.selectNodeContents(codeRef.current);
        sel.removeAllRanges();
        sel.addRange(range);
      }
      setCopyMsg("Code selected. Press Ctrl+C (or ⌘C on a Mac) to copy.");
    }
    window.setTimeout(() => setCopyMsg(""), 3500);
  };

  const stage =
    data.stage === "soft"
      ? dark ? "bg-slate-900" : "bg-slate-100"
      : dark ? "bg-slate-950" : "bg-white";

  return (
    <section id={data.id} className="scroll-mt-24 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <header className="px-5 pt-5 sm:px-6">
        <p className="font-mono text-xs font-semibold text-teal-700">{label}</p>
        <h2 className="mt-1 text-xl font-bold text-stone-900">{data.title}</h2>
        <p className="mt-1.5 max-w-2xl text-stone-600">{data.intro}</p>
      </header>

      <div className="mt-4 flex items-center justify-between border-y border-stone-200 bg-stone-50 px-3 py-2 sm:px-4">
        <span className="text-xs font-semibold tracking-wider text-stone-500 uppercase">Preview</span>
        <div className="flex rounded-lg bg-stone-200/70 p-0.5 text-xs font-semibold" role="group" aria-label="Preview theme">
          <button type="button" onClick={() => setDark(false)} aria-pressed={!dark} className={"rounded-md px-3 py-1 " + (!dark ? "bg-white text-stone-900 shadow-sm" : "text-stone-500")}>☀️ Light</button>
          <button type="button" onClick={() => setDark(true)} aria-pressed={dark} className={"rounded-md px-3 py-1 " + (dark ? "bg-stone-900 text-white shadow-sm" : "text-stone-500")}>🌙 Dark</button>
        </div>
      </div>

      <div className={"preview-resize border-b border-stone-200 " + stage}>
        <div className={dark ? "dark" : ""}>
          <div
            className="p-5 sm:p-8"
            onClickCapture={stopNav}
            onSubmitCapture={(e) => e.preventDefault()}
            dangerouslySetInnerHTML={{ __html: data.code }}
          />
        </div>
      </div>

      <div className="bg-slate-900">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2 sm:px-4">
          <div className="flex rounded-lg bg-white/10 p-0.5 text-xs font-semibold" role="group" aria-label="Code style">
            <button type="button" onClick={() => setMode("html")} aria-pressed={mode === "html"} className={"rounded-md px-3 py-1 " + (mode === "html" ? "bg-white text-slate-900" : "text-slate-300")}>HTML</button>
            <button type="button" onClick={() => setMode("jsx")} aria-pressed={mode === "jsx"} className={"rounded-md px-3 py-1 " + (mode === "jsx" ? "bg-white text-slate-900" : "text-slate-300")}>React / Next.js</button>
          </div>
          <button type="button" onClick={copy} className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white">Copy</button>
        </div>
        <pre ref={codeRef} className="overflow-x-auto px-4 whitespace-pre-wrap py-4 font-mono text-[13px] leading-6 sm:px-5"><code>{tokens}</code></pre>
        {copyMsg && <p className="px-5 pb-3 text-xs font-medium text-emerald-300" role="status">{copyMsg}</p>}
      </div>

      <div className="min-h-24 border-t border-stone-200 bg-amber-50 px-5 py-4 sm:px-6" aria-live="polite">
        {info && selected ? (
          <div>
            <code className="rounded bg-amber-200 px-1.5 py-0.5 font-mono text-sm font-semibold text-amber-950">{selected}</code>
            {info.when && <p className="mt-2 text-sm font-semibold text-amber-900">{info.when}:</p>}
            <p className={(info.when ? "mt-0.5" : "mt-2") + " text-stone-800"}>{info.what}</p>
          </div>
        ) : (
          <p className="text-sm text-amber-900">
            <strong className="font-semibold">Tap any yellow class</strong> in the code to see what it does.
          </p>
        )}
        {data.tip && <p className="mt-3 border-t border-amber-200 pt-3 text-sm text-stone-600">💡 {data.tip}</p>}
      </div>
    </section>
  );
}
