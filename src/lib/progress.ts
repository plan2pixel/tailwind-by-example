"use client";

import { useEffect, useState } from "react";

const KEY = "tailwind-by-example:done";

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function write(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("twbe-progress"));
  } catch {
    // Storage can be blocked in some embedded frames. Progress just won't be saved.
  }
}

/** The chapters the reader has marked as done, saved in localStorage. */
export function useDone() {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setDone(read());
    sync();
    window.addEventListener("twbe-progress", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("twbe-progress", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const toggle = (slug: string) => {
    const list = read();
    write(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);
  };
  return { done, toggle };
}
