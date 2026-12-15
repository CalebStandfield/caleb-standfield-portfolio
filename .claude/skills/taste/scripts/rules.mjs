// Taste lint rules. Each rule is independent: add, remove, or tune one without touching the runner.
//
// Shape:
//   id        stable id, used in output and in `taste-ignore <id>` comments
//   severity  "fail" blocks, "warn" is reported
//   files     regex tested against the path relative to the scanned root
//   pattern   regex tested against each line (use the g flag to count every hit)
//   message   what is wrong and what to do instead
//   skip      optional (line) => true to drop a hit

const SLOP_WORDS = [
  "delve", "tapestry", "testament to", "realm", "embark", "beacon", "multifaceted", "paradigm", "myriad", "plethora", "meticulous", "intricate",
  "elevate", "unlock", "unleash", "empower", "harness", "supercharge", "seamless", "seamlessly", "effortless", "effortlessly", "cutting-edge",
  "revolutionary", "transformative", "holistic", "next-level", "world-class", "best-in-class", "game-changer", "game-changing", "state-of-the-art",
  "bespoke", "synergy", "leverage", "leveraging", "reimagine", "powerful", "robust", "passionate", "innovative", "honestly", "lean", "leans", "leaning",
];

const STOCK_LINES = [
  "in today's fast-paced", "unlock the power", "whether you're", "look no further", "made simple", "it's not just", "not only",
  "let's build something", "turning ideas into", "here's the thing", "below you'll find", "this section shows",
];

const VIRTUE_WORDS = ["thoughtful", "thoughtfully", "carefully", "intentional", "intentionally", "genuinely", "truly"];

const words = (list) => new RegExp(`\\b(${list.map((w) => w.replace(/[-']/g, "[-' ]?")).join("|")})\\b`, "gi");

const TSX = /\.tsx$/;
const STYLES = /\.(tsx|css)$/;
const COPY = /^content\/.*\.ts$|\.tsx$/;
const NOT_SHADCN = (re) => ({ test: (p) => re.test(p) && !p.startsWith("components/ui/") });
const NOT_GENERATED = (re) => ({ test: (p) => re.test(p) && !p.endsWith(".generated.ts") });

// Text size floor in px. Matches text-xs (12px) and arbitrary text-[Npx] / text-[Nrem].
const under = (floor) => (line) => {
  const hits = [];
  for (const m of line.matchAll(/\btext-(xs|\[(\d*\.?\d+)(px|rem)\])/g)) {
    const px = m[1] === "xs" ? 12 : m[3] === "rem" ? Number(m[2]) * 16 : Number(m[2]);
    if (px < floor) hits.push(m[0]);
  }
  return hits;
};

// Spacing scale (system.md, Spacing): Tailwind steps 1, 2, 3, 4, 6, 8, 12, 16, 24, 32, plus 0, px and the 0.5 hairline.
const SPACING_STEPS = new Set(["0", "px", "0.5", "1", "2", "3", "4", "6", "8", "12", "16", "24", "32"]);
const offScale = (line) =>
  [...line.matchAll(/(?<![\w-])-?(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|gap-x|gap-y|space-x|space-y)-(\d+(?:\.\d+)?)(?![\w.\]])/g)]
    .filter((m) => !SPACING_STEPS.has(m[1]))
    .map((m) => m[0]);

// Diagrams (the system rail) are pictures of a system; their labels have their own, lower floor (system.md, Type).
const DIAGRAM = /(^|\/)SystemRail\.tsx$/;

export const rules = [
  {
    id: "hex-color",
    severity: "fail",
    files: NOT_SHADCN(TSX),
    pattern: /(?<![&0-9A-Za-z])#[0-9a-fA-F]{3,8}(?![0-9a-fA-F])/g,
    message: "hex color in a component. Use a token class, or var(--color-x) with withAlpha.",
  },
  {
    id: "scroll-reveal",
    severity: "fail",
    files: TSX,
    pattern: /\bwhileInView\b/g,
    message: "reveal on scroll. Nothing moves on scroll outside the rail and the wheel (motion.md).",
  },
  {
    id: "heavy-weight",
    severity: "fail",
    files: NOT_SHADCN(STYLES),
    pattern: /\bfont-(bold|extrabold|black)\b|font-weight:\s*(7|8|9)00/g,
    message: "weight 700+. Size and tracking carry a heading; use 500 or 600.",
  },
  {
    id: "small-text",
    severity: "warn",
    files: { test: (p) => NOT_SHADCN(STYLES).test(p) && !DIAGRAM.test(p) },
    test: under(13),
    message: "text under 13px. Use text-[13px] (label) or larger.",
  },
  {
    id: "off-scale-spacing",
    severity: "warn",
    files: { test: (p) => NOT_SHADCN(STYLES).test(p) && !DIAGRAM.test(p) },
    test: offScale,
    message: "spacing off the scale. Use 1, 2, 3, 4, 6, 8, 12, 16, 24 or 32.",
  },
  {
    id: "diagram-text",
    severity: "warn",
    files: DIAGRAM,
    test: under(11),
    message: "diagram label under 11px. Diagram labels floor at 11px.",
  },
  {
    id: "tracked-caps",
    severity: "warn",
    files: NOT_SHADCN(STYLES),
    pattern: /\buppercase\b(?=.*\btracking-)|\btracking-\S+(?=.*\buppercase\b)/g,
    message: "tracked all-caps label. Sentence case, mono, 13px/500.",
  },
  {
    id: "endless-loop",
    severity: "warn",
    files: STYLES,
    pattern: /\binfinite\b|repeat:\s*Infinity/g,
    message: "endless animation. Needs a job, a 2.5-4s cycle that rests on its finished frame, and a reduced-motion still.",
  },
  {
    id: "layout-animate",
    severity: "warn",
    files: TSX,
    pattern: /(animate|initial|exit|whileHover|whileTap)=\{\{[^}]*\b(width|height|top|left|margin\w*|padding\w*)\s*:/g,
    message: "animating a layout property. Animate transform and opacity only.",
  },
  {
    id: "translucent-nav",
    severity: "warn",
    files: TSX,
    pattern: /<(nav|header)\b[^>]*backdrop-blur/g,
    message: "translucent blurred nav. Prefer an opaque ground with a 1px hairline (system.md, Nav).",
  },
  {
    id: "weak-link-label",
    severity: "fail",
    files: COPY,
    pattern: /["'>]\s*(learn more|read more|click here|discover|explore|more)\s*["'<]/gi,
    message: "weak action label. Use a verb and an object (Read the resume, See the code).",
  },
  {
    id: "slop-word",
    severity: "fail",
    files: NOT_GENERATED(COPY),
    pattern: words(SLOP_WORDS),
    message: "slop word. Replace it with the fact it stands in for (copy.md).",
    skip: (line) => /^\s*(\/\/|\*|import\b)/.test(line),
  },
  {
    id: "stock-line",
    severity: "fail",
    files: NOT_GENERATED(COPY),
    pattern: words(STOCK_LINES),
    message: "stock line. Say the specific thing.",
    skip: (line) => /^\s*(\/\/|\*|import\b)/.test(line),
  },
  {
    id: "virtue-word",
    severity: "warn",
    files: NOT_GENERATED(COPY),
    pattern: words(VIRTUE_WORDS),
    message: "virtue word. Show it with a fact.",
    skip: (line) => /^\s*(\/\/|\*|import\b)/.test(line),
  },
  {
    id: "contrast-frame",
    severity: "warn",
    files: NOT_GENERATED(COPY),
    pattern: /\b(rather than|instead of|less about|not just)\b/gi,
    message: "contrast frame. State the positive alone.",
    skip: (line) => /^\s*(\/\/|\*)/.test(line),
  },
  {
    id: "non-ascii-punct",
    severity: "fail",
    files: NOT_GENERATED(/\.(ts|tsx|css)$/),
    pattern: /[\u2013\u2014\u2018\u2019\u201C\u201D\u2026]/g,
    message: "em/en dash, smart quote, or ellipsis character. Plain ASCII.",
  },
  {
    id: "exclamation",
    severity: "warn",
    files: /^content\/.*\.ts$/,
    pattern: /[A-Za-z]!(?=[\s"'`]|$)/g,
    message: "exclamation mark in copy.",
  },
];
