import { ArrowDown, ArrowUpRight, CaretDown, FilePdf } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { highlightLines } from "@/components/hero/codeHighlight";
import { copy, site } from "@/content/profile.content";
import { cn } from "@/lib/utils";
import { ResponsiveImage } from "./ResponsiveImage";
import { useTypedCode } from "./useTypedCode";

const code = `struct Profile {
    name: "Caleb Standfield",
    degree: "B.S. Computer Science",
    minor: "Japanese",
    certificate: "Data Science",
    school: "University of Utah",
    graduating: "Dec 2026",
    recent_work: "Adobe LLM pipeline",
}`;

// the snippet is fixed, so tokenize once at load instead of every render
const lines = highlightLines(code, "rust");

// portrait source, cropped to a circle
const PORTRAIT_SRC = "/pfp.jpg";

// entrance timings (taste motion.md): the h1 rises out of its mask, then each later item fades up 12px, 60ms apart, starting as the h1 is half way up
const ENTER_EASE = [0.22, 1, 0.36, 1] as const;
const H1_S = 0.7;
const FOLLOW_S = 0.52;
const FOLLOW_GAP_S = 0.06;

// circular housing: an orange ring, a gap, then the photo
function ProfilePortrait() {
  return (
    <div className="size-36 shrink-0 sm:size-40 xl:size-48">
      <div className="size-full rounded-full border border-orange/50 p-2">
        <div className="size-full overflow-hidden rounded-full border border-muted-line/30 bg-surface">
          <ResponsiveImage
            src={PORTRAIT_SRC}
            alt="Caleb Standfield"
            sizes="(min-width: 1280px) 12rem, 10rem"
            fetchPriority="high"
            className="size-full object-cover object-[50%_30%]"
          />
        </div>
      </div>
    </div>
  );
}

// One item after the h1 in the entrance. `order` 0 is the first follower.
function Follow({ order, className, children }: { order: number; className?: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: FOLLOW_S, delay: H1_S / 2 + order * FOLLOW_GAP_S, ease: ENTER_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function ProfileHero() {
  const reduceMotion = useReducedMotion();
  const { open, expanded, lineEls, caretEls, toggle } = useTypedCode(
    code,
    true,
  );

  return (
    <section
      id="home"
      data-stage="hero"
      className="flex min-h-svh scroll-mt-24 flex-col pt-24 pb-8 sm:pt-32 sm:pb-16"
    >
      <h1
        className="max-w-3xl overflow-hidden pb-1 font-heading text-[2rem] font-medium leading-[1.06] tracking-[-0.035em] text-ink-text sm:text-5xl xl:text-[4rem]"
        data-system-anchor="hero"
      >
        <motion.span
          className="block"
          initial={reduceMotion ? false : { y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: H1_S, ease: ENTER_EASE }}
        >
          {copy.hero.title}
        </motion.span>
      </h1>

      <Follow order={0}>
        <p className="mt-6 max-w-2xl text-lg leading-7 text-ink-text">
          {copy.hero.lead}
        </p>
      </Follow>

      <Follow order={1} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="#projects" className="btn-primary">
          See projects
          <ArrowDown size={17} weight="bold" />
        </a>
        <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="btn-secondary">
          <FilePdf size={17} weight="bold" />
          Read the resume
          <ArrowUpRight size={15} weight="bold" />
        </a>
      </Follow>

      <motion.article
        className="mt-8 overflow-hidden rounded-2xl border border-muted-line/25 bg-panel shadow-card sm:mt-12"
        initial={reduceMotion ? false : { scale: 0.98 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.9, ease: ENTER_EASE }}
      >
        <header className="flex items-center justify-between gap-4 border-b border-muted-line/20 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {/* on a phone the portrait moves up here, so the struct gets the card's width */}
            <ResponsiveImage
              src={PORTRAIT_SRC}
              alt=""
              sizes="2.5rem"
              className="size-10 rounded-full border border-orange/50 object-cover object-[50%_30%] sm:hidden"
            />
            <p className="font-mono text-sm font-medium text-ink-text">
              profile.rs
            </p>
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="profile-struct"
            aria-label={open ? "Collapse profile struct" : "Expand profile struct"}
            className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-orange"
          >
            <motion.span
              animate={{ rotate: open ? 0 : -90 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="flex"
            >
              <CaretDown
                size={14}
                weight="bold"
                className={cn("text-muted-line", open && "text-orange")}
              />
            </motion.span>
          </button>
        </header>

        {/* portrait and the struct sit side by side on sm+; only the struct folds */}
        <div className="flex flex-col items-center gap-6 p-3 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
          <div className="hidden sm:block">
            <ProfilePortrait />
          </div>

          <div
            id="profile-struct"
            data-expanded={expanded}
            className="grid min-w-0 flex-1 grid-rows-[0fr] self-stretch transition-[grid-template-rows] duration-300 ease-out data-[expanded=true]:grid-rows-[1fr] sm:self-center"
          >
            <div
              className={cn(
                "min-h-0 min-w-0 overflow-hidden transition-opacity duration-200",
                expanded ? "opacity-100 delay-300" : "opacity-0 duration-150",
              )}
            >
                <pre className="overflow-x-auto rounded-lg border border-muted-line/20 bg-ink/60 px-3 py-3 font-mono sm:px-4 sm:py-4 text-[13px] leading-relaxed">
                  <code>
                    {lines.map((spans, index) => (
                      <span
                        key={index}
                        className="relative block min-h-[1em] w-fit whitespace-pre"
                      >
                        <span
                          ref={(element) => {
                            lineEls.current[index] = element;
                          }}
                          className="block"
                        >
                          {spans.length ? spans : " "}
                        </span>
                        <span
                          ref={(element) => {
                            caretEls.current[index] = element;
                          }}
                          aria-hidden
                          className="pointer-events-none absolute top-[0.12em] left-0"
                          style={{ opacity: 0 }}
                        >
                          <span className="caret-blink block h-[0.95em] w-[2px] bg-orange" />
                        </span>
                      </span>
                    ))}
                  </code>
                </pre>
            </div>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
