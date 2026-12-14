# Caleb Standfield - Portfolio

Personal developer portfolio for Caleb Standfield. This repository is the git
root; the actual app lives in the [`portfolio/`](./portfolio) subdirectory.

## Repository layout

```
caleb-standfield-portfolio/   <- git root (this folder)
├── LICENSE
├── README.md                 <- you are here
└── portfolio/                <- the Vite app (all app code lives here)
    ├── index.html            <- entry HTML
    ├── src/
    │   ├── main.tsx          <- app entry, mounts <App /> into #root
    │   ├── App.tsx           <- root component
    │   ├── index.css         <- Tailwind + day/night theme tokens
    │   ├── content/          <- profile, projects, resume, contact data
    │   ├── components/portfolio/ <- page sections + system rail
    │   ├── components/ui/     <- shadcn components
    │   └── lib/               <- cn(), image, color, and theme helpers
    ├── plugins/agent-files/  <- builds llms.txt, robots.txt, sitemap.xml
    ├── public/               <- static assets (images, resume PDF)
    ├── vite.config.ts
    └── package.json
```

Colors come from theme tokens in `src/index.css`. Night is the default; the
nav toggle switches `<html data-theme>` to `light` and saves the choice, and an
inline script in `index.html` applies it before first paint. Orange and the
Adobe red are shared by both themes; everything else has a light value.

Because the app is nested one level down, **all `npm` commands must be run from
inside `portfolio/`**, not from the repository root.

## Tech stack

- [React 19](https://react.dev)
- [Vite 7](https://vite.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com)
- [Phosphor Icons](https://phosphoricons.com)
- [Motion](https://motion.dev)

## Getting started

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it.

Other scripts (also run from `portfolio/`):

```bash
npm run build     # typecheck + production build (output to dist/)
npm run preview   # serve the production build
npm run lint      # eslint
npm run images    # rebuild WebP image variants (needs cwebp, macOS)
```

To add a shadcn component:

```bash
npx shadcn@latest add button
```

## Deployment

The site is deployed on [Vercel](https://vercel.com), which tracks the `main`
branch, so every push to `main` triggers a production deploy. Because the app is
nested, Vercel's **Root Directory** is set to `portfolio/` and the framework
preset is Vite (build output is `dist/`).

> Only push to `main` when the site is ready to go live.

## Current status

The portfolio uses a content-first, single-page layout with profile, experience, projects, resume, and contact sections. At desktop widths, a fictional reference
architecture runs beside the page content. Three structured scenes cover
ingress, application and data, and delivery and operations. Expandable code
nodes mix grouped and standalone arrangements, while obstacle-aware connections
and realistic traffic scenarios show how requests, data, releases, telemetry,
and recovery move through the system. The delivery and operations scene keeps
that story focused with seven core components. Narrower screens use the same
content without mounting the diagram.

Projects show on a wheel: one project large in front, the next ones peeking at
the sides. Horizontal scroll, swipe, the arrows, or the arrow keys spin it, and
a counter shows the position. Each project's media is a list of slides, where a
slide is one image, a few images side by side, an app screenshot in a phone frame, or a video. Slides advance every 4 seconds and pause on hover; the arrows and dots step them by hand. Back to back phone slides keep the phone in place and swap its screen. Videos play only on the front card while it is on screen.

Profile, project, resume, and contact data live in
`portfolio/src/content/profile.content.ts`. System-rail content is configured in
`portfolio/src/components/portfolio/portfolio.config.ts`; each box's offset there is where it would like to sit, and the rail pushes boxes down when one would overlap the box above. Page copy (headings, intros, contact line) is the `copy` block in `profile.content.ts`. Static project images
and videos, the downloadable resume, and the social preview live in
`portfolio/public/`.

After adding or changing an image in `public/`, run `npm run images`. It writes
WebP copies at 480/960/1200/1600px wide to `public/img/` plus a manifest
(`src/content/images.generated.ts`) with each image's size. Images render
through `ResponsiveImage`, which uses the manifest for `srcset` and
`width`/`height`, so the browser loads only what the screen needs and keeps the
layout steady while images load. Commit the generated files.

## Crawler and agent files

`portfolio/plugins/agent-files` is a Vite plugin that renders `llms.txt`,
`robots.txt`, and `sitemap.xml` from the content module and page routes. They
are served by the dev server and written to `dist/` on build. It also injects a
schema.org `Person` JSON-LD block and a link to `llms.txt` into `index.html`.
Edit the content module and these files update with it.
