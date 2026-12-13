---
name: taste
description: Design taste rules for the portfolio site. Use whenever you design, redesign, restyle, polish, or review any part of the site (a section, the hero, cards, the nav, motion, copy, theme tokens), or when something looks generic, templated, or AI-made. Covers one design system, layout and edges, motion, copy, and a check pass with a static linter.
---

# Taste

Build the site a strong engineer would ship: it says plainly who Caleb is and what he builds, shows the real work on every screen, and looks made for this person, not from a template and not like an art piece.

The site is a tech page. A dark default page, code, the system rail, and one live effect are all fair game. What is not fair game is decoration with no job.

## House rules

These win over everything else in this skill.

1. **The work is the picture.** Every screen shows something real: project media, real UI, real code, the system rail. Never a mood gradient, stock art, or a drawn stand-in for a real logo.
2. **One system.** One spacing scale, one type scale, one radius family, one button pair, one card recipe, one link look. Every color is a token from `src/index.css` (`references/system.md`).
3. **Equal edges.** Every block starts and ends on the content column's lines. Nothing pokes out one side, nothing scrolls sideways at any width (`references/layout.md`).
4. **Sections sized to screens.** The hero fills the first screen alone. Every other section is one to two screens of content, its heading first and top aligned, never half empty, and no single card is taller than a screen.
5. **Motion in three places only:** the hero's entrance once on load, the one or two moments the page owns (the system rail, the project wheel), and the hover and press layer. Nothing fades in on scroll (`references/motion.md`).
6. **No caption under any image.** A heading names the set; a project's name sits inside its card.
7. **Copy is plain and true.** Every fact comes from `src/content/profile.content.ts`. Nothing invented, no slop words, in Caleb's voice (`references/copy.md`).
8. **Checked, not guessed.** Run the linter and look at the page at every width before calling it done (`references/check.md`).

## The run

1. **Read the brief.** Write down what the change is for, who reads it (engineer, hiring manager, recruiter, founder), and the one action we want (read a project, open the resume, email). Note the real material: project media, facts in `profile.content.ts`.
2. **Write the copy first** (`references/copy.md`). Headings, body, buttons, alt text. For anything that matters (hero line, project blurbs), run the reviewer personas in `.claude/agents/review-*.md` as `CLAUDE.md` describes.
3. **Plan as screens.** One line per section: its id, its one idea, its picture, its height (1 or 2 screens), and what moves in it and why. Cut any motion that has no "why".
4. **Build in the system.** Tokens and Tailwind classes from `references/system.md`, layout from `references/layout.md`, motion values from `references/motion.md`. Write new CSS only when a token or class cannot say it, and add a token instead of a one-off value when it will repeat.
5. **Check** (`references/check.md`): `node .claude/skills/taste/scripts/taste-lint.mjs` from the repo root, `npm run build`, `npm run lint`, then look at the page at 1440, 1024, 820, 768, 390 and 320, in night and day, with reduced motion on once.
6. **Report:** lint result (every FAIL fixed or waived with a reason), what was checked by eye and at which widths, what could not be checked, and any rule broken on purpose with why.

## Checklist

- **First screen:** says who and what with one hard fact (a school, a company, a shipped thing), at most two actions, nothing of the next section showing at 1440x900 or 390x844.
- **Sections:** heading first and top aligned, 1 to 2 screens from content alone, every card fits one screen, nothing sparse.
- **Edges:** every block on the column lines, the rail and content columns line up with the nav, no sideways scroll at 320.
- **One system:** one button pair, one card style, one radius family, one link look, two boxes deep at most, no hardcoded hex.
- **Type:** body text 16px and up in reading text, nothing under 13px, headings at weight 500 or 600, never 700+, lines at most about 65 characters.
- **Color:** the page stays mostly neutral, orange is the one accent, syntax colors carry data roles (rail edges, code) only. Contrast 7:1 for reading text, 4.5:1 for muted labels, in both themes.
- **Motion:** hero enters once; the moments run in their own space; every link, button and linked card answers the pointer; no scroll reveals; reduced motion shows everything at rest and hides nothing.
- **Copy:** passes `references/copy.md` and Caleb's voice, buttons are a verb and an object, no "Learn more".
- **Access:** every control named, alt on images, headings one level at a time, focus ring visible and never under the fixed nav, 44px tap targets outside running text.
- **Fast:** images through `ResponsiveImage`, videos only play on screen, no layout shift on load.
- **Your eyes:** next to linear.app, vercel.com, or a strong engineer's personal site, it reads as made by someone who cares; nothing tilted, staggered, cut, or overlapping.

## Never

- A card, row, or heading that fades or rises in on scroll; parallax on text; scroll-jacking; scroll-snap.
- A carousel that advances by itself, timed tabs, a marquee of logos, random blinking or twinkling.
- Tilt, glow-at-cursor, magnetic buttons, shine sweeps, bounce or overshoot easing.
- A gradient button, a ghost button as a third style, a shadowed button.
- Invented numbers, quotes, testimonials, or metrics. "ML lean" or any framing that puts ML ahead of full stack.
- Hex values in components, a second spacing or radius scale, `font-bold` headings.

## References

All in `references/`. Read `system.md`, `layout.md` and `copy.md` in full before the first change of a redesign; the rest when the change touches them.

- `system.md`: tokens, type, color, radius, buttons, nav, cards, access.
- `layout.md`: screens, edges, grid, the hero, sections.
- `motion.md`: the three layers, every timing and distance, reduced motion.
- `copy.md`: copy rules, model copy tells, voice.
- `check.md`: the linter, the browser pass, waivers.
