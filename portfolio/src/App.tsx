import { memo, useEffect, useState } from "react";
import {
  GithubLogo,
  LinkedinLogo,
  List,
  Moon,
  Sun,
  X,
} from "@phosphor-icons/react";

import { ContactSection } from "@/components/portfolio/ContactSection";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ProfileHero } from "@/components/portfolio/ProfileHero";
import { ProjectSlots } from "@/components/portfolio/ProjectSlots";
import { ResumeSection } from "@/components/portfolio/ResumeSection";
import { SystemRail } from "@/components/portfolio/SystemRail";
import {
  useMediaQuery,
  usePortfolioStage,
} from "@/components/portfolio/usePortfolioStage";
import { useStageUrl } from "@/components/portfolio/useStageUrl";
import {
  smoothScrollToElement,
  smoothScrollToY,
} from "@/components/portfolio/scrollUtils";
import type { PortfolioStage } from "@/components/portfolio/portfolio.types";
import {
  portfolioStages,
  stagePaths,
  stageSectionId,
} from "@/components/portfolio/portfolio.routes";
import { withAlpha } from "@/lib/color";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

// Nav word for each stage that gets one; the hero is reached through the logo. Paths, section ids and order come from portfolio.routes, so a new section is one entry here.
const navLabels: Partial<Record<PortfolioStage, string>> = {
  experience: "Experience",
  projects: "Projects",
  resume: "Resume",
  contact: "Contact",
};

const navigation = portfolioStages.flatMap((stage) => {
  const label = navLabels[stage];
  return label ? [{ stage, label, path: stagePaths[stage], sectionId: stageSectionId[stage] }] : [];
});

const socials = [
  {
    href: "https://github.com/CalebStandfield",
    label: "GitHub",
    Icon: GithubLogo,
  },
  {
    href: "https://www.linkedin.com/in/caleb-standfield/",
    label: "LinkedIn",
    Icon: LinkedinLogo,
  },
];

export default function App() {
  const activeStage = usePortfolioStage();
  const showSystemRail = useMediaQuery("(min-width: 1024px)");
  useStageUrl(activeStage);

  return (
    <main className="relative min-h-screen overflow-clip bg-ink text-ink-text">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-55"
        style={{
          backgroundImage: `radial-gradient(${withAlpha("var(--color-grain)", 42)} 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 45% 32%, black 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 45% 32%, black 55%, transparent 100%)",
        }}
      />

      <Navigation activeStage={activeStage} />

      <div className="relative z-10 mx-auto grid max-w-[1600px] px-4 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(26rem,1fr)] lg:gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(22rem,2fr)] xl:gap-12 2xl:gap-16">
        <PortfolioContent />

        {showSystemRail && <SystemRail stage={activeStage} />}
      </div>

      <SiteFooter />
    </main>
  );
}

// the stage changes as you scroll past each section; memo keeps those updates
// from re-rendering the whole content column, which takes no props
const PortfolioContent = memo(function PortfolioContent() {
  return (
    <div className="relative min-w-0" data-portfolio-content>
      <ProfileHero />
      <ExperienceSection />
      <ProjectSlots />
      <ResumeSection />
      <ContactSection />
    </div>
  );
});

// Jumps to a section and keeps the URL on its path, for the nav and the phone menu.
function goToSection(item: (typeof navigation)[number]) {
  smoothScrollToElement(item.sectionId);
  window.history.replaceState(null, "", item.path);
}

// Nav word: rests bare, a 1px line draws under it on hover, the active one keeps a 2px orange bar.
const navWordClass = (active: boolean) =>
  cn(
    "relative py-1 font-mono text-sm transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-0.5 after:origin-left after:bg-current after:transition-transform after:duration-150 after:ease-[cubic-bezier(.2,.8,.2,1)] hover:text-orange focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange",
    active
      ? "text-orange after:h-0.5 after:scale-x-100"
      : "text-muted-line after:h-px after:scale-x-0 hover:after:scale-x-100",
  );

const iconButtonClass =
  "flex size-11 items-center justify-center rounded-md text-muted-line transition-colors duration-150 hover:text-orange focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-orange";

function Navigation({ activeStage }: { activeStage: PortfolioStage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-muted-line/15 bg-ink">
      <div className="mx-auto flex h-[4.35rem] max-w-[1600px] items-center justify-between gap-6 px-4 sm:px-8">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);
            smoothScrollToY(0);
            window.history.replaceState(null, "", "/");
          }}
          className="flex h-11 min-w-0 items-center font-mono text-sm tracking-wide sm:text-base"
        >
          <span>
            <span className="text-orange">caleb</span>
            <span className="text-muted-line">::</span>
            <span className="text-ink-text">standfield</span>
            <span className="hidden text-muted-line xl:inline"> // CS @ Utah</span>
          </span>
        </a>

        <div className="flex items-center gap-4 lg:gap-6">
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {navigation.map((item) => (
              <a
                key={item.path}
                href={item.path}
                aria-current={activeStage === item.stage ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  goToSection(item);
                }}
                className={navWordClass(activeStage === item.stage)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className={cn(iconButtonClass, "hidden md:flex")}
              >
                <Icon size={22} weight="fill" />
              </a>
            ))}
            <ThemeToggle />
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="phone-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className={cn(iconButtonClass, "-mr-2 md:hidden")}
            >
              {menuOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          id="phone-menu"
          className="fixed inset-x-0 top-[4.35rem] bottom-0 flex flex-col bg-ink px-4 pt-2 pb-8 md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          {navigation.map((item) => (
            <a
              key={item.path}
              href={item.path}
              aria-current={activeStage === item.stage ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                goToSection(item);
              }}
              className={cn(
                "flex h-14 items-center border-b border-muted-line/15 font-mono text-lg",
                activeStage === item.stage ? "text-orange" : "text-ink-text",
              )}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="btn-secondary flex-1">
                <Icon size={18} weight="fill" />
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const next = theme === "dark" ? "day" : "night";
  const Icon = theme === "dark" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={iconButtonClass}
    >
      <Icon size={22} weight="fill" />
    </button>
  );
}
