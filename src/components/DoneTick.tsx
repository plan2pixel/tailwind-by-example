"use client";

import { useDone } from "@/lib/progress";

export function DoneTick({ slug }: { slug: string }) {
  const { done } = useDone();
  if (!done.includes(slug)) return null;
  return <span className="rounded-full bg-teal-600 px-2 py-0.5 text-xs font-bold text-white">✓ Done</span>;
}

export function DoneCount({ total }: { total: number }) {
  const { done } = useDone();
  if (!done.length) return null;
  return (
    <p className="mt-3 text-sm font-medium text-teal-800">
      You've finished {done.length} of {total} chapters. {done.length === total ? "Brilliant work! 🎉" : "Keep going!"}
    </p>
  );
}

export function DoneButton({ slug }: { slug: string }) {
  const { done, toggle } = useDone();
  const isDone = done.includes(slug);
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      className={
        "rounded-xl px-5 py-3 font-semibold transition " +
        (isDone ? "bg-teal-100 text-teal-900 hover:bg-teal-200" : "bg-teal-700 text-white hover:bg-teal-600")
      }
    >
      {isDone ? "✓ Chapter done (tap to undo)" : "Mark this chapter as done"}
    </button>
  );
}
