# System

One system for the whole site. Tokens live in `portfolio/src/index.css`; components use Tailwind classes built from them. Never add a second grid, spacing scale, type scale, radius family, button, card, hairline, or link style. If a value repeats, it becomes a token.

## Spacing

- Tailwind's 4px scale only, from this set: 1, 2, 3, 4, 6, 8, 12, 16, 24, 32 (4 to 128px). No arbitrary `p-[13px]`, `gap-[18px]`.
- Heading to its content: the `.section-body` class, 32px on a phone and 48px from 640px up.
- Cards in a row: 24px apart (`gap-6`), 12px on a phone.
- Section padding: the `.section` class in `index.css`, 128px top and 96px bottom from 640px up, 96 and 64 on a phone. Every content section uses it; the hero has its own, and contact keeps the top and ends on its footer (`layout.md`).

## Type

Geist Variable for text and headings, Geist Mono for code, labels, and anything that reads as the system (nav, rail, chips). Two families, never a third.

| Level | 1440 | 390 | Weight | Notes |
|---|---|---|---|---|
| h1 | 64 to 72 | 36 to 40 | 500 | tight tracking (-0.03em), at most 3 lines at every width |
| h2 | 40 to 48 | 28 to 30 | 500 to 600 | one size site-wide |
| h3, card title | 20 to 24 | 18 to 20 | 500 | one size per kind of element |
| lead | 18 to 20 | 17 to 18 | 400 | line height 1.5 to 1.6 |
| body | 16 | 16 | 400 | line height 1.6 to 1.75 |
| small | 14 | 14 | 400 | meta, dates |
| label | 13 | 13 | 500 | mono, sentence case |

- Each level at least 1.3x the next from 1024 up (1.2x below).
- Nothing under 13px. Not chips, not legal lines, not image text. `text-xs` (12px) and `text-[0.66rem]` are out. The one exception is the system rail, which is a diagram: its node subtitles, edge labels, and code language tags may go down to 11px. Its titles stay 13px. No tracked caps there either.
- Never 700 or 800. Size and tracking carry a heading, not weight.
- Sentence case everywhere. No tracked all-caps labels, no small caps. The `// label` mono comment style is the site's signature; it stays sentence case and is not stacked over every section heading (see `copy.md`, eyebrows).
- Reading lines at most about 65 characters (`max-w-prose` or `max-w-2xl`).
- A number never breaks from its unit. Every word is live text, never baked into an image.

## Color

- **The interface stays about 90% neutral.** Color comes from the work: project media, code, the rail.
- **Orange is the one accent.** It marks the main action, the active nav item, focus, links on hover, and small marks. Under about 3% of a screen elsewhere. `on-orange` is its text color.
- **Syntax colors carry data roles only:** rail edge kinds, code highlighting, project accents tied to real content. Never as grounds, gradients, or decoration. Violet in particular never becomes an accent, ground, or tint (the taste-skill ban on violet as a design color); it may stay as one data role in the rail.
- **Red is Adobe's** and only appears with Adobe content.
- **Grounds:** `ink` (body), `page` (behind), `surface` and `panel` (raised). Separation by a ground change or space, not by hairlines between sections.
- **Contrast** in both themes: reading text (`ink-text`) 7:1 on its ground, muted text (`muted-line`) 4.5:1 and only for labels, dates, meta, and a heading's grey half. Large text (24px+) muted at 3:1 minimum.
- **Highlight by contrast, not by color.** No marker highlights or colored bars behind words.
- **Never a hex in a component.** Use the Tailwind token, or `var(--color-x)` with `withAlpha` (`src/lib/color.ts`) for inline styles and SVG. SVG fill and stroke go through `style`.
- **Theme** is chosen once on load or by the toggle, never by scrolling. Every new token gets a value in both the `:root` and `:root[data-theme="light"]` blocks.

## Radius

One family, all from `--radius` (10px), in three steps by size of the thing:

- `rounded-2xl`: large cards and panels (the hero card, project cards, the resume card, rail clusters).
- `rounded-xl`: small cards and frames (contact links, rail nodes, an empty media frame).
- `rounded-lg` and `rounded-md`: controls and chips (buttons, icon tiles, tags), and media inside a card.

Never an arbitrary radius (`rounded-[0.7rem]`). Never mix sharp and round on the same kind of element. A device frame (the phone) keeps its own physical radius.

## Buttons and links

- Two button styles site-wide: primary (filled orange, `on-orange` text) and secondary (outline: `muted-line/25` border, faint surface fill). Exactly one primary in any view.
- 44px tall, label 15 to 16px, 20 to 24px side padding, at most two in a row, full width on a phone.
- Never a gradient, shadowed, slanted, or third button style. The `project-link` class is the secondary; its colored variants are the same shape in a data color, not a third style.
- Text links: one look. Resting text with a faint underline, the ink line draws left to right on hover (`motion.md`). Nav words rest bare and take the same drawn line.
- Icon-only controls get `aria-label` and a 44x44 hit area even when the glyph is 22px.

## Nav

- Fixed, full width, opaque ground (`bg-ink`), 1px hairline under it from the first paint. Same at every scroll depth: no shrink, hide, color flip, or floating pill. Prefer opaque over `backdrop-blur` with a translucent ground; if blur stays, it is the one exception and is reported.
- Its inner width and side padding match the content's, so the logo sits on the left content line and the last control ends on the right one.
- Three to five plain one-word nouns, mono, never wrapping. The active section: orange text plus a 2px bar or drawn line, one at a time.
- Under 768px (once the words and icons no longer fit on one line beside the logo): the words and social links move into a full-screen sheet behind a 44x44 menu button with `aria-expanded`. Check the bar at 640, 700 and 768 after adding a nav word.

## Cards

- One card recipe: `surface` or `panel` ground, 1px `muted-line/15` to `/25` border, `rounded-lg`, 24px padding (16 on a phone).
- Two levels deep at most: a card may hold a media frame or a chip row, never a card in a card in a card.
- One height per card row. All cards in the project wheel share one grid cell, so the wheel's height is the tallest card's.
- Media inside a card: one ratio per row, `object-cover`, frame `overflow-hidden` so hover zoom never grows the box.

## Access

- Every control has a name. Icon buttons: `aria-label`.
- Images: `alt` says what it shows; decorative ones `alt=""` and `aria-hidden`.
- Headings step down one level at a time; one h1.
- No `tabindex` above 0. Tab order is reading order.
- Focus: a 2px ring in orange, 2px offset, no transition, never hidden under the fixed nav (`scroll-margin-top` on targets).
- Tap targets 44px outside running text, 8px apart.
