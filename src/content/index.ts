import { basics } from "./basics";
import { buttons } from "./buttons";
import { cards } from "./cards";
import { forms } from "./forms";
import { navigation } from "./navigation";
import { layout } from "./layout";
import { responsive } from "./responsive";
import { feedback } from "./feedback";
import { effects } from "./effects";
import type { Chapter } from "./types";

export const chapters: Chapter[] = [basics, buttons, cards, forms, navigation, layout, responsive, feedback, effects];

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((c) => c.slug === slug);
}

export const exampleCount = chapters.reduce((n, c) => n + c.examples.length, 0);
