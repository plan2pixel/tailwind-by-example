// Turns a Tailwind class name into a short plain-English explanation.
// It covers the classes used on this site and most everyday utilities.

export type Explanation = {
  /** e.g. "When the mouse is over it" (empty when there is no prefix). */
  when: string;
  /** What the class does. */
  what: string;
  /** True when the class wasn't recognised. */
  unknown?: boolean;
};

const SCREENS: Record<string, string> = { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" };
const CONTAINERS: Record<string, string> = {
  "3xs": "16rem (256px)", "2xs": "18rem (288px)", xs: "20rem (320px)", sm: "24rem (384px)", md: "28rem (448px)",
  lg: "32rem (512px)", xl: "36rem (576px)", "2xl": "42rem (672px)", "3xl": "48rem (768px)", "4xl": "56rem (896px)",
  "5xl": "64rem (1024px)", "6xl": "72rem (1152px)", "7xl": "80rem (1280px)",
};

const VARIANTS: Record<string, string> = {
  hover: "When the mouse is over it",
  focus: "When it has focus (clicked or tabbed into)",
  "focus-visible": "When it has keyboard focus",
  "focus-within": "When anything inside it has focus",
  active: "While it's being pressed",
  disabled: "When it's disabled",
  visited: "For links you've already visited",
  checked: "When it's ticked",
  invalid: "When the value isn't valid",
  first: "On the first item only",
  last: "On the last item only",
  odd: "On every odd item",
  even: "On every even item",
  placeholder: "For the placeholder text",
  dark: "In dark mode",
  "group-hover": "When the mouse is over the parent marked group",
  "group-focus": "When the parent marked group has focus",
  "peer-checked": "When the earlier sibling marked peer is ticked",
  "peer-focus": "When the earlier sibling marked peer has focus",
  "peer-invalid": "When the earlier sibling marked peer isn't valid",
  "motion-safe": "Only for people who haven't asked for reduced motion",
  "motion-reduce": "Only for people who asked for reduced motion",
  before: "For the ::before pseudo-element",
  after: "For the ::after pseudo-element",
  print: "When the page is printed",
};

const COLOURS = new Set([
  "slate", "gray", "zinc", "neutral", "stone", "red", "orange", "amber", "yellow", "lime", "green", "emerald",
  "teal", "cyan", "sky", "blue", "indigo", "violet", "purple", "fuchsia", "pink", "rose",
]);

const TEXT_SIZES: Record<string, string> = {
  xs: "0.75rem (12px)", sm: "0.875rem (14px)", base: "1rem (16px)", lg: "1.125rem (18px)", xl: "1.25rem (20px)",
  "2xl": "1.5rem (24px)", "3xl": "1.875rem (30px)", "4xl": "2.25rem (36px)", "5xl": "3rem (48px)",
  "6xl": "3.75rem (60px)", "7xl": "4.5rem (72px)", "8xl": "6rem (96px)", "9xl": "8rem (128px)",
};
const WEIGHTS: Record<string, string> = {
  thin: "100", extralight: "200", light: "300", normal: "400", medium: "500", semibold: "600", bold: "700",
  extrabold: "800", black: "900",
};
const RADII: Record<string, string> = {
  "": "0.25rem (4px)", xs: "0.125rem (2px)", sm: "0.25rem (4px)", md: "0.375rem (6px)", lg: "0.5rem (8px)",
  xl: "0.75rem (12px)", "2xl": "1rem (16px)", "3xl": "1.5rem (24px)", "4xl": "2rem (32px)", none: "0",
  full: "fully round",
};
const SIDES: Record<string, string> = {
  "": "on every side", x: "on the left and right", y: "on the top and bottom", t: "on the top", r: "on the right",
  b: "on the bottom", l: "on the left", s: "at the start (left in English)", e: "at the end (right in English)",
};
const CORNERS: Record<string, string> = {
  "": "all corners", t: "the top corners", r: "the right corners", b: "the bottom corners", l: "the left corners",
  tl: "the top left corner", tr: "the top right corner", bl: "the bottom left corner", br: "the bottom right corner",
};
const DIRS: Record<string, string> = {
  t: "top", tr: "top right", r: "right", br: "bottom right", b: "bottom", bl: "bottom left", l: "left", tl: "top left",
};

const SIMPLE: Record<string, string> = {
  flex: "Turns on flexbox, which lays its children out in a row.",
  "inline-flex": "Flexbox, but the box itself sits inline with text, sized to its content.",
  grid: "Turns on CSS grid, which lays its children out in rows and columns.",
  "inline-grid": "A grid that sits inline with text.",
  block: "Makes it a block, so it starts on its own line and fills the width.",
  "inline-block": "Sits inline with text but can have a width, height and padding.",
  inline: "Sits inline with text, like a word in a sentence.",
  hidden: "Hides it completely (display: none).",
  contents: "The box disappears, but its children stay.",
  "flex-row": "Lays children out left to right.",
  "flex-col": "Stacks children top to bottom.",
  "flex-wrap": "Lets items wrap onto a new line when they run out of room.",
  "flex-1": "Grows to fill the space that's left, and can shrink if needed.",
  "flex-auto": "Grows and shrinks based on its own size.",
  "flex-none": "Never grows or shrinks.",
  grow: "Grows to fill spare space.",
  "shrink-0": "Never shrinks smaller than its content, even when space is tight.",
  "items-start": "Lines children up along the top (or start).",
  "items-center": "Lines children up through the middle.",
  "items-end": "Lines children up along the bottom (or end).",
  "items-baseline": "Lines children up along the bottom of their text.",
  "items-stretch": "Stretches children to the same height.",
  "justify-start": "Packs items at the start of the row.",
  "justify-center": "Packs items in the centre of the row.",
  "justify-end": "Packs items at the end of the row.",
  "justify-between": "Puts the first item at the start, the last at the end, and spreads the rest evenly between.",
  "justify-around": "Spreads items with equal space around each one.",
  "justify-evenly": "Spreads items with exactly equal gaps.",
  "place-items-center": "Centres children both across and down. The quickest way to centre something.",
  "self-center": "Centres just this item, whatever its parent says.",
  relative: "Positions it normally, and makes it the anchor for any absolute children.",
  absolute: "Takes it out of the flow and places it relative to the nearest relative parent.",
  fixed: "Pins it to the screen, so it stays put when you scroll.",
  sticky: "Scrolls normally until it reaches its top/bottom setting, then sticks.",
  static: "Normal positioning (the default).",
  "overflow-hidden": "Clips anything that spills outside the box, including at rounded corners.",
  "overflow-auto": "Adds scroll bars only when the content is too big.",
  "overflow-x-auto": "Lets it scroll sideways when the content is too wide.",
  "mx-auto": "Equal automatic margin on the left and right, which centres a block that has a width.",
  "ml-auto": "Automatic left margin, which pushes it as far right as it can go.",
  "mr-auto": "Automatic right margin, which pushes it as far left as it can go.",
  "text-left": "Aligns text to the left.",
  "text-center": "Centres the text.",
  "text-right": "Aligns text to the right.",
  "text-justify": "Stretches lines so both edges are straight.",
  "text-transparent": "Makes the text colour see-through, often used to show a gradient behind it.",
  uppercase: "SHOWS THE TEXT IN CAPITALS.",
  lowercase: "shows the text in lower case.",
  capitalize: "Capitalises The First Letter Of Each Word.",
  italic: "Makes the text italic.",
  underline: "Underlines the text.",
  "no-underline": "Removes the underline.",
  "line-through": "Draws a line through the text.",
  truncate: "Keeps the text on one line and cuts it off with … if it's too long.",
  "font-sans": "Uses the sans-serif font stack.",
  "font-serif": "Uses the serif font stack.",
  "font-mono": "Uses a monospaced (code) font.",
  "sr-only": "Hides it visually but keeps it for screen readers.",
  "not-sr-only": "Undoes sr-only.",
  "cursor-pointer": "Shows the pointing hand cursor.",
  "cursor-not-allowed": "Shows the 'not allowed' cursor.",
  "pointer-events-none": "Ignores clicks and taps, so they pass through to what's underneath.",
  "select-none": "Stops text from being selected.",
  "resize-none": "Stops a text area from being resized by dragging.",
  "appearance-none": "Removes the browser's built-in styling.",
  "bg-clip-text": "Clips the background to the shape of the text.",
  "list-disc": "Bullet points.",
  "list-decimal": "Numbered list.",
  "list-none": "No bullets or numbers.",
  "list-inside": "Puts bullets inside the text box.",
  "object-cover": "Fills the box with the image, cropping it if needed.",
  "object-contain": "Fits the whole image inside the box.",
  "aspect-square": "Keeps it square.",
  "aspect-video": "Keeps it at 16:9, like a video.",
  transition: "Animates changes to colour, opacity, shadow and transform.",
  "transition-all": "Animates changes to every property.",
  "transition-colors": "Animates colour changes.",
  "transition-opacity": "Animates opacity changes.",
  "transition-transform": "Animates moves, scales and rotations.",
  "transition-shadow": "Animates shadow changes.",
  "ease-linear": "Moves at a constant speed.",
  "ease-in": "Starts slowly, then speeds up.",
  "ease-out": "Starts fast, then slows down at the end.",
  "ease-in-out": "Slow at both ends, faster in the middle.",
  "animate-spin": "Spins round and round forever.",
  "animate-ping": "Grows and fades out, like a radar ping.",
  "animate-pulse": "Gently fades in and out.",
  "animate-bounce": "Bounces up and down.",
  "animate-none": "Turns off any animation.",
  group: "Marks this as a group, so children can use group-hover: and friends.",
  peer: "Marks this as a peer, so later siblings can use peer-checked: and friends.",
  "@container": "Marks this as a container, so children can use @sm:, @md: and friends to react to its width.",
  container: "Sets max-width to match the current screen breakpoint.",
  "outline-none": "Removes the browser's focus outline. Add your own focus style so keyboard users can still see it.",
  "outline-hidden": "Hides the outline but keeps it in Windows high contrast mode.",
  "ring-inset": "Draws the ring inside the box instead of outside.",
  border: "Adds a 1px border on every side.",
  "border-solid": "Solid border line.",
  "border-dashed": "Dashed border line.",
  "border-dotted": "Dotted border line.",
  "border-none": "No border.",
  shadow: "A small soft shadow.",
  "shadow-none": "No shadow.",
  ring: "A 1px ring outline (box-shadow).",
  rounded: "Rounds the corners by 0.25rem (4px).",
  "whitespace-nowrap": "Never wraps the text onto a new line.",
  "break-words": "Lets long words break onto the next line.",
  "min-w-0": "Allows it to shrink below its content's width. Needed for truncate inside flex.",
  "min-h-screen": "At least as tall as the screen.",
  "h-full": "100% of the parent's height.",
  "w-full": "100% of the parent's width.",
  "size-full": "100% of the parent's width and height.",
  "w-screen": "As wide as the screen.",
  "h-screen": "As tall as the screen.",
  "col-span-full": "Stretches across every column.",
  "space-y-reverse": "Reverses the spacing direction.",
  "divide-y": "Adds a 1px line between each child, stacked vertically.",
  "divide-x": "Adds a 1px line between each child, side by side.",
};

function spacing(v: string): string | null {
  if (v === "px") return "1px";
  if (v === "0") return "0";
  if (v === "auto") return "automatic";
  if (v === "full") return "100%";
  if (/^\d+(\.\d+)?$/.test(v)) {
    const n = parseFloat(v);
    return `${n / 4}rem (${n * 4}px)`;
  }
  const frac = v.match(/^(\d+)\/(\d+)$/);
  if (frac) return `${+(+frac[1] / +frac[2] * 100).toFixed(2)}%`;
  const arb = v.match(/^\[(.+)\]$/);
  if (arb) return arb[1].replace(/_/g, " ");
  return null;
}

function colour(v: string): string | null {
  let alpha = "";
  const slash = v.lastIndexOf("/");
  if (slash > 0) {
    alpha = ` at ${v.slice(slash + 1)}% opacity`;
    v = v.slice(0, slash);
  }
  if (v === "white" || v === "black") return v + alpha;
  if (v === "transparent") return "see-through";
  if (v === "current") return "the current text colour";
  if (v === "inherit") return "the parent's colour";
  const m = v.match(/^([a-z]+)-(\d{2,3})$/);
  if (m && COLOURS.has(m[1])) {
    const shade = +m[2];
    const feel = shade <= 100 ? "very light" : shade <= 300 ? "light" : shade <= 500 ? "medium" : shade <= 700 ? "dark" : "very dark";
    return `${m[1]} ${shade} (${feel})${alpha}`;
  }
  const arb = v.match(/^\[(.+)\]$/);
  if (arb) return arb[1] + alpha;
  return null;
}

function base(cls: string): string | null {
  if (SIMPLE[cls]) return SIMPLE[cls];

  let neg = false;
  if (cls.startsWith("-")) { neg = true; cls = cls.slice(1); }
  const minus = neg ? "minus " : "";

  let m: RegExpMatchArray | null;

  // Padding and margin
  if ((m = cls.match(/^([pm])([xytrblse]?)-(.+)$/))) {
    const s = spacing(m[3]);
    if (s) {
      const what = m[1] === "p" ? "Padding (space inside the box)" : "Margin (space outside the box)";
      const extra = neg ? ". The minus pulls it the other way, so it overlaps its neighbour" : "";
      return `${what} of ${minus}${s} ${SIDES[m[2]]}${extra}.`;
    }
  }
  if ((m = cls.match(/^gap(-[xy])?-(.+)$/))) {
    const s = spacing(m[2]);
    if (s) return `A gap of ${s} between children${m[1] === "-x" ? " in a row" : m[1] === "-y" ? " in a column" : ""}.`;
  }
  if ((m = cls.match(/^space-([xy])-(.+)$/))) {
    const s = spacing(m[2]);
    if (s) return `Adds ${s} of space between each child, ${m[1] === "y" ? "stacked top to bottom" : "side by side"}.`;
  }
  // Sizes
  if ((m = cls.match(/^(w|h|size|min-w|min-h|max-h)-(.+)$/))) {
    const s = spacing(m[2]);
    const names: Record<string, string> = { w: "Width", h: "Height", size: "Width and height", "min-w": "Minimum width", "min-h": "Minimum height", "max-h": "Maximum height" };
    if (s) return `${names[m[1]]} of ${s}.`;
  }
  if ((m = cls.match(/^max-w-(.+)$/))) {
    if (CONTAINERS[m[1]]) return `Never wider than ${CONTAINERS[m[1]]}.`;
    if (m[1] === "none") return "No maximum width.";
    const s = spacing(m[1]);
    if (s) return `Never wider than ${s}.`;
  }
  if ((m = cls.match(/^(top|right|bottom|left|inset|inset-x|inset-y)-(.+)$/))) {
    const s = spacing(m[2]);
    if (s) return `Places it ${minus}${s} from the ${m[1].replace("inset-x", "left and right").replace("inset-y", "top and bottom").replace("inset", "every side")} of its positioned parent.`;
  }
  if ((m = cls.match(/^translate-([xy])-(.+)$/))) {
    const s = spacing(m[2]);
    if (s) return `Moves it ${s} ${m[1] === "x" ? (neg ? "left" : "right") : (neg ? "up" : "down")} without affecting the layout.`;
  }

  // Text
  if ((m = cls.match(/^text-(.+)$/))) {
    if (TEXT_SIZES[m[1]]) return `Text size ${TEXT_SIZES[m[1]]}, with a matching line height.`;
    const c = colour(m[1]);
    if (c) return `Text colour: ${c}.`;
  }
  if ((m = cls.match(/^font-(.+)$/)) && WEIGHTS[m[1]]) return `Font weight ${WEIGHTS[m[1]]} (${m[1]}).`;
  if ((m = cls.match(/^leading-(.+)$/))) {
    const named: Record<string, string> = { none: "1", tight: "1.25", snug: "1.375", normal: "1.5", relaxed: "1.625", loose: "2" };
    if (named[m[1]]) return `Line height of ${named[m[1]]} times the text size.`;
    const s = spacing(m[1]);
    if (s) return `Line height of ${s}.`;
  }
  if ((m = cls.match(/^tracking-(.+)$/))) return `Letter spacing: ${m[1]}. Wider tracking suits small capitals.`;
  if ((m = cls.match(/^line-clamp-(\d+)$/))) return `Shows at most ${m[1]} lines of text, then adds ….`;

  // Backgrounds
  if ((m = cls.match(/^bg-linear-to-(t|tr|r|br|b|bl|l|tl)$/))) return `A linear gradient towards the ${DIRS[m[1]]}. Set its colours with from-, via- and to-.`;
  if ((m = cls.match(/^bg-(\[.+\])$/))) return `Background: ${m[1].slice(1, -1).replace(/_/g, " ")}.`;
  if ((m = cls.match(/^bg-size-(\[.+\])$/))) return `Background size: ${m[1].slice(1, -1).replace(/_/g, " ")}.`;
  if ((m = cls.match(/^bg-(.+)$/))) { const c = colour(m[1]); if (c) return `Background colour: ${c}.`; }
  if ((m = cls.match(/^(from|via|to)-(.+)$/))) {
    const c = colour(m[2]);
    if (c) return `The gradient ${m[1] === "from" ? "starts" : m[1] === "via" ? "passes through" : "ends"} at ${c}.`;
  }
  if ((m = cls.match(/^accent-(.+)$/))) { const c = colour(m[1]); if (c) return `Colours the tick and fill of checkboxes, radios and sliders: ${c}.`; }

  // Borders
  if ((m = cls.match(/^border-([xytrblse])$/))) return `A 1px border ${SIDES[m[1]]}.`;
  if ((m = cls.match(/^border(-[xytrblse])?-(\d+)$/))) return `A ${m[2]}px border ${SIDES[(m[1] ?? "").slice(1)]}.`;
  if ((m = cls.match(/^border(-[xytrblse])?-(.+)$/))) { const c = colour(m[2]); if (c) return `Border colour${m[1] ? " " + SIDES[m[1].slice(1)] : ""}: ${c}.`; }
  if ((m = cls.match(/^rounded(?:-(t|r|b|l|tl|tr|bl|br))?(?:-(.+))?$/))) {
    const size = m[2] ?? "";
    if (RADII[size] !== undefined) {
      const where = CORNERS[m[1] ?? ""];
      return size === "full" ? `Makes ${where} fully round. On a square, that's a circle.` : `Rounds ${where} by ${RADII[size]}.`;
    }
    const arb = size.match(/^\[(.+)\]$/);
    if (arb) return `Rounds ${CORNERS[m[1] ?? ""]} by ${arb[1]}.`;
  }
  if ((m = cls.match(/^ring-(\d+)$/))) return `A ${m[1]}px ring around it, drawn with a shadow so it doesn't change the size.`;
  if ((m = cls.match(/^ring-offset-(\d+)$/))) return `A ${m[1]}px gap between the ring and the box.`;
  if ((m = cls.match(/^ring-(.+)$/))) { const c = colour(m[1]); if (c) return `Ring colour: ${c}.`; }
  if ((m = cls.match(/^outline-(\d+)$/))) return `A ${m[1]}px outline.`;
  if ((m = cls.match(/^outline-offset-(\d+)$/))) return `A ${m[1]}px gap between the outline and the box.`;
  if ((m = cls.match(/^outline-(.+)$/))) { const c = colour(m[1]); if (c) return `Outline colour: ${c}.`; }

  // Effects
  if ((m = cls.match(/^shadow-(2xs|xs|sm|md|lg|xl|2xl)$/))) return `A ${m[1]} drop shadow. Bigger sizes look further off the page.`;
  if ((m = cls.match(/^shadow-(.+)$/))) { const c = colour(m[1]); if (c) return `Shadow colour: ${c}, for a coloured glow.`; }
  if ((m = cls.match(/^opacity-(\d+)$/))) return `${m[1]}% opaque${+m[1] < 100 ? ", so you can partly see through it" : ""}.`;
  if ((m = cls.match(/^scale-(\d+)$/))) return `Scales it to ${m[1]}% of its size.`;
  if ((m = cls.match(/^rotate-(\d+)$/))) return `Rotates it ${minus}${m[1]} degrees${neg ? " (anticlockwise)" : " clockwise"}.`;
  if ((m = cls.match(/^duration-(\d+)$/))) return `Transitions take ${m[1]}ms.`;
  if ((m = cls.match(/^delay-(\d+)$/))) return `Waits ${m[1]}ms before transitions start.`;
  if ((m = cls.match(/^blur-(.+)$/))) return `Blurs it (${m[1]}).`;
  if ((m = cls.match(/^backdrop-blur-(.+)$/))) return `Blurs whatever is behind it (${m[1]}), for a frosted glass look.`;

  // Grid and flex extras
  if ((m = cls.match(/^grid-cols-(\d+)$/))) return `A grid with ${m[1]} equal column${m[1] === "1" ? "" : "s"}.`;
  if ((m = cls.match(/^grid-rows-(\d+)$/))) return `A grid with ${m[1]} equal rows.`;
  if ((m = cls.match(/^col-span-(\d+)$/))) return `Stretches across ${m[1]} columns.`;
  if ((m = cls.match(/^row-span-(\d+)$/))) return `Stretches across ${m[1]} rows.`;
  if ((m = cls.match(/^basis-(.+)$/))) { const s = spacing(m[1]); if (s) return `Starts at ${s} wide before growing or shrinking.`; }
  if ((m = cls.match(/^order-(.+)$/))) return `Changes its order in the row to ${m[1]}.`;
  if ((m = cls.match(/^z-(\d+)$/))) return `Stacking level ${m[1]}. Higher numbers sit on top.`;

  return null;
}

/** Splits "dark:hover:bg-x" into variants and the base class. Brackets may contain colons. */
function split(cls: string): { variants: string[]; base: string } {
  const parts: string[] = [];
  let depth = 0, start = 0;
  for (let i = 0; i < cls.length; i++) {
    const ch = cls[i];
    if (ch === "[") depth++;
    else if (ch === "]") depth--;
    else if (ch === ":" && depth === 0) { parts.push(cls.slice(start, i)); start = i + 1; }
  }
  return { variants: parts, base: cls.slice(start) };
}

function variantText(v: string): string {
  if (VARIANTS[v]) return VARIANTS[v];
  if (SCREENS[v]) return `On screens ${SCREENS[v]} wide and up`;
  const cq = v.match(/^@(.+)$/);
  if (cq && CONTAINERS[cq[1]]) return `When its @container is ${CONTAINERS[cq[1]]} wide or more`;
  if (v.startsWith("aria-")) return `When aria-${v.slice(5)} is true`;
  return `With the ${v}: variant`;
}

export function explain(cls: string): Explanation {
  const { variants, base: b } = split(cls);
  const when = variants.map((v, i) => (i ? variantText(v).replace(/^\w/, (c) => c.toLowerCase()) : variantText(v))).join(", and ");
  const what = base(b);
  if (what) return { when, what };
  return {
    when,
    what: `A Tailwind utility. Search for "${b}" in the Tailwind docs to learn more.`,
    unknown: true,
  };
}
