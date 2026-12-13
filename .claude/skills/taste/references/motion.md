# Motion

All motion through `motion/react` or CSS transitions. Every value below is a token; use it, do not invent a new one. If a value is missing, add it here first.

## The rule: three places, nothing else

1. **The hero's entrance,** once on load: the h1 rises line by line, then the lead and actions fade up, the picture settles. About 1.1s total, then the hero stands.
2. **The moments.** The page owns two: the system rail (its scenes change with the section in view and its pulses run along the edges) and the project wheel (spun by the visitor). These are the only things that react to scroll, and only inside their own space. A third moment needs a reason written in the plan.
3. **The hover and press layer** on every link, button, linked card, and linked image.

**Scrolling moves nothing else.** No card, row, heading, or tile fades, rises, or staggers in as it scrolls into view. No `whileInView` reveals, no parallax on text, no scroll-snap, no smooth-scroll library, no scroll progress bar.

**Why it moves.** The plan names each motion and its job in a few words ("hero: name first, then what to do"; "rail: shows which part of the system this section is"). A motion with no job is cut. Content is whole and readable at rest, without script, and under reduced motion.

## Tokens

| Token | Value | Use |
|---|---|---|
| hover in | 150ms | buttons, links, arrows |
| hover out | 120ms | the same, leaving |
| press | 90ms | button press |
| card | 180ms in, 120ms out | linked card lift |
| image | 600ms in, 400ms out | photo zoom inside its frame |
| panel | 200ms open, 120ms close | menus, sheets |
| slide | 240ms | an indicator travelling |
| media swap | 400ms, in-out | a carousel slide or a phone screen changing on click |
| loop cycle | 2.5 to 4s (3.2s default) | a repeating visual inside a card or the rail |

Curves:

- UI ease-out `[0.2, 0.8, 0.2, 1]` for every UI step.
- Entrance `[0.22, 1, 0.36, 1]` for something settling (the hero, a moment arriving).
- In-out `[0.65, 0, 0.35, 1]` only for travel (the wheel turning, an indicator).
- Linear for loops.
- No bounce and no overshoot. Springs only if they are critically damped (no visible overshoot).

Animate `transform` and `opacity` only (colors on hover too). Never width, height, top, left, margin, or padding. Motion's `layout` prop is fine for a shared-element move; it animates transform.

## Hover and press

Hover moves only for a fine pointer (`@media (hover: hover) and (pointer: fine)`, Tailwind's `hover:` already does this in v4). Keyboard focus shows the same state as hover.

| Part | Motion |
|---|---|
| Button | fill steps toward the ink (or an outline gains a faint fill and stronger border), box rises 1px; press sinks to 1px below rest and scales 0.985 |
| Arrow icon in a link | moves 3px right and settles back |
| Text link | an ink line draws left to right under it, leaves to the right |
| Nav word | darkens or turns orange, a 1px line draws 4px under it |
| Linked card | lifts 2px, border darkens a step, optional soft shadow (blur 24px, 10% ink max) |
| Unlinked card | nothing |
| Image in a linked card | scales 1.02 to 1.03 inside its frame; never dims or takes an overlay |
| Focus | 2px orange ring, 2px offset, no transition |

Nothing resizes or pushes a neighbour. No rotate, skew, tilt, glow, shine sweep, magnetic pull, or cursor follower.

## The hero's entrance

- h1 lines rise out of a mask (`overflow-hidden` per line, `y: "100%"` to `0`), 700ms each, 80ms apart.
- Then the lead, actions, and facts fade up 12px, 520ms each, 60ms apart, starting as the last line is half way up.
- The hero's picture is never hidden: it settles from scale 1.05 (a photo) or 0.98 (a window or code frame) to 1 over 0.9 to 1.1s.
- Once per visit, never again on scroll, never longer than about 1.1s.
- Under reduced motion, with no script, or if the script is late, the hero stands as written. Use `initial={reduceMotion ? false : {...}}` so it never flashes hidden.
- A typed-code reveal counts as the hero's picture settling; it must finish in about 1.5s or show finished text under reduced motion.

## Loops

- A loop cycles in 2.5 to 4s and repeats; it starts on its finished picture and holds that picture for the last 10 to 15% of each cycle.
- One subject per cycle (a pulse runs an edge, a status flips), one change every 1 to 2s, each change 300ms or less.
- Never two loops in one screen outside the rail. Anything still moving 5s after it is seen gets a pause control, or is the rail itself.
- Life signs only inside a visual: a caret inside a code frame (1s, hard step), a pulse along an edge. No lone blinking dot, no block cursor after a headline. A caret that blinks forever after the typing ends rests instead.
- Loops start on load and never start or stop on scroll. An IntersectionObserver may only mount or pause offscreen work.

## Reduced motion

Read `useReducedMotion()` from `motion/react`. Under reduced motion:

- Colors still change on hover; menus fade; a press shows as a deeper tone, not a move.
- The hero stands as written. Loops show their finished frame. The rail shows its scene without pulses. The wheel jumps instead of turning.
- Nothing stays hidden.

## Never

- A reveal, rise, stagger, or fade on scroll; a heading that rises on every section; a second hero entrance.
- A carousel or slider that advances by itself, timed tabs, a rotating notice, a marquee.
- Random blinking, twinkling, scrambled text, hue cycling. Every change shows a state, a step, or real data.
- A hover slower than its token, a delay before a button reacts, an animated focus ring, an animated width or height.
