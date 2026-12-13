# Check

Three passes, in order. A change is not done until all three are clean or every leftover is reported with a reason.

## 1. Static

From the repo root:

```bash
node .claude/skills/taste/scripts/taste-lint.mjs          # taste rules, exit 1 on FAIL
cd portfolio && npm run lint && npm run build              # eslint, tsc, vite
```

Linter flags: `--json` for machine output, `--only hex-color,slop-word` to run a subset, a path to scan another folder.

Rules live in `scripts/rules.mjs`, one object each. Add a rule by appending an object; the runner never changes. Every rule maps to a line in `system.md`, `motion.md`, or `copy.md`; if you add a rule, add or point to its line there.

**Waivers.** A hit you judge wrong is silenced on the line itself or the line above, with a reason: `// taste-ignore hex-color mask color, not a paint`. Never silence a rule by rewording around its regex. Report every waiver you add.

## 2. In the browser

Run the dev server (`npm run dev` in `portfolio/`, leave it running if it already is) and look, using the `run` skill or Claude in Chrome. At each width take a screenshot at the top and at every section's top.

| Width x height | Look for |
|---|---|
| 1440x900 | hero alone on the first screen; each section one or two screens; rail and content lined up with the nav |
| 1024x768 | rail still fits; nothing squeezed under its minimum |
| 820x1180, 768x1024 | stacked splits words first; no section sliding off the screen grid; first screen ends on a whole element |
| 390x844 | one column, buttons full width, menu sheet works, nothing under 13px |
| 320 | no sideways scroll, nothing overlapping |

Then, at 1440:

- Hover one button, one link, one linked card, one linked image. Each one visibly answers (`motion.md` values).
- Tab from the top. The first stop is reachable, the ring shows at once, never under the nav.
- Toggle day and night. Every token has a value in both; no text drops under its contrast floor.
- Turn on reduced motion (devtools rendering panel, `prefers-reduced-motion: reduce`) and reload. The hero stands, loops rest, nothing is hidden.
- Reload with the network throttled. No layout shift as fonts and images land.

## 3. Your eyes

Put a 1440 screenshot of each section next to a site with real taste (linear.app, vercel.com, rauno.me, a strong engineer's personal site). Ask:

- Does it read as made by this person, or could it be anyone's template?
- Is anything tilted, staggered, cut, or overlapping?
- Is the work the picture, or is something decorating it?
- Would an engineer skimming for 6 seconds know who this is and what he builds?

## Report

Lead with the linter's `TASTE:` line. Then: every waiver and why, every warn kept and why, the widths and themes checked by eye, what could not be checked, and any house rule broken on purpose.
