// Single source for who I am and what I've built. Plain data with no imports,
// so both the React app and the build-time agent files (llms.txt, sitemap,
// robots.txt) read from it.

export type ProjectStatus = "complete" | "in_progress";

// One carousel slide. `images` shows its srcs side by side. `phone` shows one app screenshot (720x1566) inside a phone frame; back to back phone slides keep the phone in place and swap only its screen.
// Videos and posters live in public/ like images; run `npm run images` after
// adding a poster so it gets WebP variants.
export type ProjectMedia =
  | { type: "image"; src: string }
  | { type: "images"; srcs: string[] }
  | { type: "phone"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string };

export interface ProjectData {
  id: string;
  status: ProjectStatus;
  title: string;
  /** Short blurb. Leads the card and llms.txt. */
  summary?: string;
  /** Longer paragraphs shown under the summary on the card. */
  details?: string[];
  tags: string[];
  /** One entry per slide, in order. */
  media: ProjectMedia[];
  repositoryUrl?: string;
  demoUrl?: string;
  /** Button text for demoUrl. Defaults to "Try the demo". */
  demoLabel?: string;
}

export type ContactId = "email" | "github" | "linkedin";

export interface ContactLink {
  id: ContactId;
  label: string;
  value: string;
  href: string;
}

export const site = {
  name: "Caleb Standfield",
  url: "https://calebstandfield.dev",
  title: "Software Engineer Portfolio",
  tagline:
    "New grad full stack software engineer (Dec 2026). Software Engineer Intern at Adobe in summer 2026, where I built a code migration pipeline that pairs deterministic transforms with LLM translation. University of Utah: B.S. Computer Science (AI track), Japanese minor, Data Science Certificate.",
  // Paragraphs, rendered in order.
  about: [
    "I'm a full-stack engineer who likes backend and systems work. At Adobe I built an end-to-end code migration pipeline that moves AppMeasurement analytics code to the Web SDK, from ingest through deterministic and LLM translation to writeback. On Cadenza, my capstone Apple Music app, I built realtime listen-along sessions over WebSockets, idempotent listening event ingestion, and the analytics tab on top of it. I'm also writing a multithreaded HTTP server from scratch in Rust.",
  ],
  resumeUrl: "/Caleb_Standfield_Resume.pdf",
} as const;

// Words on the page that are not project or resume data. Headings name a thing, intros add a fact or stay empty.
export const copy = {
  hero: {
    title: "Caleb Standfield, full stack software engineer.",
    lead: "New grad, University of Utah, Dec 2026. Prev. Software Engineer Intern at Adobe, where I built a pipeline that migrates analytics code to the Web SDK with deterministic transforms and LLM translation.",
  },
  experience: {
    title: "Experience",
  },
  projects: {
    title: "Projects",
    intro: "Cadenza (an Apple Music app), a Rust server load testing lab, a C++ blackjack engine, and a Vim trainer.",
  },
  resume: {
    title: "Resume",
  },
  contact: {
    title: "Open to new grad roles",
    intro: "Full stack and backend roles, graduating Dec 2026. Email is the best way to reach me.",
    footer: "Built with React and TypeScript.",
  },
} as const;

export const contactLinks: ContactLink[] = [
  {
    id: "email",
    label: "Email",
    value: "calebjstandfield@gmail.com",
    href: "mailto:calebjstandfield@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/CalebStandfield",
    href: "https://github.com/CalebStandfield",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/caleb-standfield",
    href: "https://www.linkedin.com/in/caleb-standfield/",
  },
];

export const projectSlots: ProjectData[] = [
  {
    id: "cadenza",
    status: "in_progress",
    title: "Cadenza",
    summary:
      "My capstone project, built by a team of four. A music app on top of Apple Music: tag your songs, drag tags into AND, OR, NOT groups, and get a live playlist reflective of your exact mood. Or use Cadenza's AI assistant with NLP to generate playlists for you.",
    details: [
      "I built live sessions where friends listen along and chat over WebSockets, with roles for who can queue songs or control playback. I also built the idempotent listening event log behind the analytics tab, and shared playlists with invite codes.",
    ],
    tags: [
      "Rust",
      "axum",
      "TypeScript",
      "React Native",
      "Expo",
      "PostgreSQL",
      "Supabase",
      "WebSockets",
      "LLM Integration",
    ],
    media: [
      { type: "phone", src: "/cadenza/screens/library.webp", alt: "Cadenza library home with playlists, artists, albums, songs, queries and tags" },
      { type: "phone", src: "/cadenza/screens/tags.webp", alt: "Cadenza tags page, a colored card per tag with its song count" },
      { type: "phone", src: "/cadenza/screens/metadata.webp", alt: "Cadenza suggested tags and metadata tags for a song" },
      { type: "phone", src: "/cadenza/screens/query.webp", alt: "Cadenza query builder combining two tags, 62 results" },
      { type: "phone", src: "/cadenza/screens/analytics.webp", alt: "Cadenza analytics with the top songs this week" },
      { type: "phone", src: "/cadenza/screens/live.webp", alt: "Cadenza live session with requests, people and chat" },
    ],
    demoUrl: "https://cadenzawebsite.xyz",
    demoLabel: "Visit the site",
  },
  {
    id: "web-server",
    status: "in_progress",
    title: "Server Stress",
    summary:
      "The $12 server challenge on my own hardware. A Rust feed API on SQLite, load tested with k6 to find how many users it can serve with p95 latency under 500ms.",
    details: [
      "I built the lab around it: an agent caps the server's CPU and memory with Docker, an orchestrator searches for the max load, and a React dashboard charts every run. Next I'm swapping axum for my own HTTP server, written from scratch.",
    ],
    tags: [
      "Rust",
      "axum",
      "SQLite",
      "k6",
      "Docker",
      "React",
      "Load Testing",
    ],
    media: [
      { type: "image", src: "/web-server/run-steps.png" },
      { type: "image", src: "/web-server/run-errors.png" },
      { type: "image", src: "/web-server/new-run.png" },
    ],
  },
  {
    id: "blackjack",
    status: "complete",
    title: "Blackjack",
    summary:
      "Blackjack game engine in C++ and Qt with AI opponents, built by a team of six.",
    details: [
      "A finite state machine drives the game flow and event handling. We worked in agile sprints with daily scrums.",
    ],
    tags: [
      "C++",
      "Qt",
      "Object-Oriented Design",
      "Finite State Machines",
      "Event-Driven Programming",
      "Game AI",
      "Scrum",
    ],
    media: [
      { type: "image", src: "/blackjack/blackjack_main.png" },
      { type: "image", src: "/blackjack/blackjack_bet.png" },
      { type: "image", src: "/blackjack/blackjack_playing.png" },
      { type: "image", src: "/blackjack/blackjack_blackjack.png" },
      { type: "image", src: "/blackjack/blackjack_won.png" },
      { type: "image", src: "/blackjack/blackjack_lost.png" },
    ],
    repositoryUrl:
      "https://github.com/CalebStandfield/full-blackjack-game-engine-with-UI",
  },
  {
    id: "learn-vim",
    status: "complete",
    title: "Learn Vim",
    summary:
      "Interactive Vim trainer. Transform text or code in as few keystrokes as you can, with instant feedback and par scores to beat.",
    details: [
      "I used it to run a lunch and learn for my org: a Vim refresher plus a talk on how to keep using Vim in the age of AI.",
    ],
    tags: [
      "JavaScript",
      "React",
      "Vim Emulation",
      "Interactive Learning",
      "Gamification",
      "UX Design",
    ],
    media: [
      { type: "image", src: "/learn-vim/learn-vim-home.png" },
      { type: "image", src: "/learn-vim/learn-vim-level-select.png" },
      { type: "image", src: "/learn-vim/learn-vim-arena.png" },
      { type: "image", src: "/learn-vim/learn-vim-solved.png" },
    ],
    demoUrl: "https://learn-vim-ruddy.vercel.app/",
  },
];

export interface ExperienceData {
  company: string;
  role: string;
  dates: string;
  highlights: string[];
}

const adobe: ExperienceData = {
  company: "Adobe",
  role: "Software Engineer Intern",
  dates: "May 2026 - Aug 2026",
  highlights: [
    "Built an end-to-end code migration pipeline in Python and TypeScript that converts AppMeasurement analytics code to the Web SDK, extending support beyond Adobe Tags to standalone JavaScript implementations.",
    "Made the pipeline source-agnostic, so JavaScript files, code snippets, and Adobe Tags custom code share the same ingest, translation, and writeback stages, with output as snippets, files, or zip archives.",
    "Used Tree-sitter, dependency graphs, and topological sorting to find analytics code and its context, then combined deterministic processing with LLM translation to generate native Web SDK code.",
    "Built frontend and backend review workflows that surface conversion results and point users to the exact code needing manual fixes.",
  ],
};

export const experience: ExperienceData[] = [adobe];

export const resume = {
  education: {
    school: "University of Utah",
    location: "Salt Lake City, UT",
    degree: "Bachelor of Science in Computer Science",
    details: [
      "Artificial Intelligence Track",
      "Minor in Japanese",
      "Data Science Certificate",
    ],
    graduation: "Expected Dec 2026",
    gpa: "GPA: 3.788",
  },
  skills: [
    {
      label: "Coursework",
      values: [
        "Algorithms",
        "Data Structures",
        "Computer Systems",
        "Computer Organization",
        "Software Practice I & II",
        "Artificial Intelligence",
        "Machine Learning",
        "NLP",
        "Data Mining",
        "Linear Algebra",
        "Discrete Mathematics",
      ],
    },
    {
      label: "Languages",
      values: [
        "Rust",
        "C++",
        "C#",
        "Python",
        "Java",
        "TypeScript",
        "SQL",
        "HTML",
        "CSS",
      ],
    },
    {
      label: "Frameworks",
      values: [
        "Axum",
        "Tokio",
        "FastAPI",
        "React Native",
        "Next.js",
        "Flutter",
        "TailwindCSS",
        "PyTorch",
        "WebAssembly",
        "Blazor",
      ],
    },
    {
      label: "Tools",
      values: [
        "PostgreSQL",
        "MongoDB",
        "Docker",
        "Git",
        "Linux Command Line",
        "Tree-sitter",
        "LaTeX",
      ],
    },
    {
      label: "Engineering",
      values: [
        "Backend Development",
        "Full-Stack Development",
        "Concurrency",
        "API Design",
        "System Design",
        "ML Integration",
      ],
    },
  ],
  work: `${adobe.company}, ${adobe.role}, ${adobe.dates}`,
} as const;
