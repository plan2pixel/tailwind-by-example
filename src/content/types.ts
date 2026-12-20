export type Example = {
  id: string;
  title: string;
  /** One or two sentences on what this example teaches. */
  intro: string;
  /** The HTML shown in the preview and the code panel. */
  code: string;
  /** An optional tip shown under the code. */
  tip?: string;
  /** Preview background: "plain" (white or slate-950) or "soft" (slate-100). */
  stage?: "plain" | "soft";
};

export type Chapter = {
  slug: string;
  number: number;
  title: string;
  emoji: string;
  summary: string;
  examples: Example[];
};

/** Removes the shared indent so code strings can be written indented. */
export function dedent(s: string): string {
  const lines = s.replace(/^\n/, "").replace(/\s+$/, "").split("\n");
  const indent = Math.min(
    ...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length),
  );
  return lines.map((l) => l.slice(indent)).join("\n");
}
