// Kept free of imports so build tooling (vite.config.ts) can read it too.
export type PortfolioStage = "hero" | "experience" | "projects" | "resume" | "contact";

// Every stage in page order. The scroll tracker and anything else that walks the stages reads this list.
export const portfolioStages: PortfolioStage[] = ["hero", "experience", "projects", "resume", "contact"];

// URL path shown for each stage. Hero is the bare root, no /home.
export const stagePaths: Record<PortfolioStage, string> = {
  hero: "/",
  experience: "/experience",
  projects: "/projects",
  resume: "/resume",
  contact: "/contact",
};

// DOM id of the section element that each stage scrolls to.
export const stageSectionId: Record<PortfolioStage, string> = {
  hero: "home",
  experience: "experience",
  projects: "projects",
  resume: "resume",
  contact: "contact",
};

// Reverse lookup: which stage owns a given path. Unknown paths fall back to hero.
export function stageForPath(path: string): PortfolioStage {
  const match = (Object.entries(stagePaths) as [PortfolioStage, string][]).find(
    ([, p]) => p === path,
  );
  return match ? match[0] : "hero";
}
