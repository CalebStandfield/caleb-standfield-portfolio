# Layout

Screens, edges, the grid, and the hero. The look comes from heights, padding, and lines, not from decoration.

## The frame

- One max width and one side gutter for the nav, every section, and the footer. Today that is `max-w-[1600px]` with `px-4 sm:px-8`. Change it in one place, never per section.
- From 1024 up the page is two columns: the content column and the system rail. The rail's top and the content's top line up; the rail never pushes past the content's right edge or the gutter.
- Under 1024 the rail is gone and the content column is the page.

## Sections sized to screens

The judge is a screenshot at `scrollY = k * viewport height`. Each one should show one section.

- **The hero** fills exactly the first screen (`min-h-svh`, minus the nav). Nothing of the next section shows at 1440x900, 1024x768, 820x1180, 768x1024, or 390x844.
- **Every other section** gets its height from its content, never from padding added to hit a number. Measure content height c (the h2's top to the last content's bottom) at both judge sizes. One screen of content is the viewport minus the nav and the section padding: about 680px at 1440x900 and about 600px at 390x844.

| c | Do |
|---|---|
| under half a screen (340 at 1440, 300 at 390) | merge into the section above as its last block, or give it its picture |
| half to one screen | fine as is |
| one to two screens (680 to 1360 at 1440, 600 to 1200 at 390) | fine; the check below must pass |
| over two screens | split into two sections, each with its own h2 |

- **The check for a tall section:** take a screenshot at every scroll position where a section heading sits at the top under the nav. The screenshot must not show a card cut by the bottom edge whose top is in the previous section. Put differently, the gap between one section's last content and the next heading is the section's bottom padding plus the next one's top padding, never less.
- **The last section** (contact) is the one exception to the shared padding: it ends on its footer, which may leave it shorter than a screen. Never push empty space in to fill the screen.
- **No card taller than a screen, with a buffer, from 640px up.** Any single card (a project card, the hero card) is at most the viewport minus the nav minus 24px: 806px at 1440x900. The buffer means one more line of copy does not quietly break it. On a phone the column is too narrow for that without hiding content, so there a card may run past one screen, but its title and its media show together on the first screen it enters, and its links are never the only thing pushed past that screen with nothing else below the media.
- **Top aligned.** The h2 is the first content, the section's top padding under the section top. Never center content vertically in a tall box.
- **Fill.** A short block (a quote, a facts row, the contact links) merges into the section above as its last element. No strip sections.
- **Separation** by a ground change or space, never by rules or shadows between sections.
- **The tablet** (640 to 1023) is where sections overflow: stacked content grows, and every later section slides off the screen grid. Check 820 and 768 every time.
- Use `svh` for screen heights, never `dvh` (it jumps as the URL bar moves). Never a height set by script.

## Equal edges

- Every block starts on the left content line or a grid column start, and every block that ends on the right ends on the right line or a column end.
- Anything wider than half the column runs the full column.
- Card rows: the first card on the left line, the last on the right, all one height, every row full.
- Two text lines at most: the left line and one split line. Pick the split once (for example 5/7 or 6/6 of a 12-column grid) and use it on every split.
- Splits: text left, visual right, top aligned, the same way every time. Never alternating left/right.
- Centered text is the exception: one block at most per page, narrower than half the column.
- Nothing scrolls sideways at any width; no swipe rows outside the project wheel's own stage, which spins in place and never moves the page.
- Nothing crosses a section edge, is cut off by an ellipsis, staggered, or peeking out behind another.

## The hero

- One h1 naming who and what (`copy.md`), one lead line, one hard fact, at most two actions. The picture is the work (code, the rail's first scene, a project), never a mood.
- The h1 is the first thing in the column, at most three lines at every width, never smaller than an h2.
- The picture ends inside the hero: beside the words in a split, behind them as a layer, or below them only if the whole hero still ends 24px above the fold. Never a card or frame sliced by the fold.
- At 820 and 768 the split stacks words first, then the picture in what is left. Its bottom edge ends on a whole element or clearly bleeds a big frame on purpose.
- Phone: text first, buttons full width (stack only if they do not fit on one line).
- Never a loader, an entry gate, a slider between heroes, or an entrance that hides words a visitor could be reading.

## Pictures

- Project media keeps one ratio per row (16:10, 4:3, or 1:1), `object-cover`, `rounded-lg`, inside a frame with `overflow-hidden`.
- No picture taller than one screen's content (about 680px at 1440x900) outside the hero.
- Full bleed only for a layer behind a section's words. Never out to one side only.
- Every image through `ResponsiveImage` with its original public path. Rerun `npm run images` after adding one.
- Video: muted, inline, poster first, plays only on the front card while on screen.

## Footer

The contact block and the footer are one section: row 1 the close (one line and the main action), row 2 the links and a legal row (name, current year). No sign-off line, no pun.
