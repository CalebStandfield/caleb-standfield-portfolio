# Copy

Say who Caleb is and what he builds, in words a stranger gets in five seconds. Every sentence is one he would say out loud to an engineer across a table. The voice is `~/VOICE.md`: casual, plain, short, no metaphors, no em dashes, ASCII only. This file adds the rules for site copy on top of it.

## Facts

- Every fact comes from `portfolio/src/content/profile.content.ts`. If a fact is not there, add it there first, then use it. Never invent a number, a metric, a quote, a testimonial, a user count, or a company.
- Full stack first. ML is one of the things he does, never the framing. Never "ML lean", "ML focus", or similar.
- Past roles read "Prev." not "Ex-". The Adobe work is a pipeline (ingest to writeback); "pipeline" is accurate.
- Numbers sit in a sentence with their unit, uneven where real. No round, unsourced proof figures ("3x faster", "10k+ users").

## Five rules

1. **The h1 names the person and the work** in 2 to 8 words: what he is and what he builds. Never a riddle, a command, a mood, or a slogan over a plain sub-line.
2. **The first screen holds one hard fact:** a school, a company, a shipped product, a date.
3. **Every heading has a noun that names a thing:** projects, the resume, a project's name, a tool. A plain claim ("Ships the whole stack") is fine. Never a bare command ("Get in touch"), a question, a colon heading, or a line that only makes sense after the page.
4. **Buttons and links are a verb plus what you get,** 1 to 5 words: "Read the resume", "See the code", "Email Caleb", "Watch the demo". A bare noun only where the link opens that thing ("GitHub"). Never "Learn more", "Read more", "Discover", "Explore", "Click here".
5. **Few actions, one wording each.** At most two in the hero. The main action reads the same everywhere it appears.

## Lengths

- Hero lead: 15 to 30 words, what he builds and for whom or where.
- Under a heading: one line to two sentences, 10 to 40 words.
- Project blurb: 1 or 2 sentences, 25 words at most, with one concrete detail from the content file. Details go in the project's `details` field, not the blurb.
- Card titles: one line, real words, a verb and an object or the project's name. Never a coy label.
- About 60 to 80 words a screen outside code and UI mocks. Over that, cut: the second sentence under a heading first, then card bodies to one sentence.

## Model copy tells

One tell proves little; clusters are the signal. `scripts/taste-lint.mjs` counts the ones it can.

**Banned words** (each stands in for a fact): delve, tapestry, testament, realm, embark, beacon, multifaceted, paradigm, myriad, plethora, meticulous, intricate, elevate, unlock, unleash, empower, harness, supercharge, seamless, effortless, cutting-edge, revolutionary, transformative, holistic, next-level, world-class, best-in-class, game-changer, state-of-the-art, bespoke, synergy, leverage, reimagine, powerful, robust, passionate, innovative. Plus Caleb's own bans: "honestly", "I don't (really) buy".

**Stock lines:** "In today's fast-paced world", "Unlock the power of", "Whether you're A or B", "Look no further", "X made simple", "It's not just X, it's Y", "Not only X but also Y", "Let's build something together", "I love turning ideas into reality", "Here's the thing".

**Shapes to cap or cut:**

- "Not X, but Y" and every substitute ("rather than", "instead of", "less about X than Y"). Say the thing and stop.
- Two-fragment headings "X. Y." at most once a site.
- The strip of figures: a row of 3 or 4 numbers over one-word labels. Put each number in the sentence it proves.
- The -ing rider tacked onto a fact (", ensuring a smooth experience").
- The question answered at once ("The result? Faster deploys.") and the colon reveal.
- Virtue words about himself: passionate, honest, thoughtful, carefully, intentional, genuinely, truly, simply.
- Eyebrows: a small label over every section heading. The `// label` mono comment is the site's signature; use it where it adds a fact (a path, a stage name), not as a template stamped on every section.
- Perfect evenness: every card the same length, every section the same shape. Spend words where there is most to say.
- Process talk: "This section shows", "Below you'll find". The page never talks about itself.
- Exclamation marks, emoji bullets, em dashes, smart quotes.
- A stale year in the footer.

**Over-correction to watch:**

| Rule | Habit it breeds | Counter |
|---|---|---|
| No em dashes | comma splices | a period or parentheses |
| No "not X but Y" | "rather than", "instead of" | state the positive alone |
| No hype words | calm words: quietly, steady, simply | a fact in place of the adjective |
| Be specific | invented numbers | the content file, or a plainer line |
| Short sentences | a drumbeat of fragments | one sentence a section may run long |

**Not tells** (leave them alone): plain "is" and "has", a list of three when there are three things, a transition word, perfect grammar.

## Read it aloud

Read every line out loud as if to a hiring engineer. If it is unclear what he did, rewrite it. Then run the reviewer personas on anything a reader sees first (hero, project blurbs, contact line).
