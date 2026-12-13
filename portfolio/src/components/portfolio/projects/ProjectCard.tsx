import { ArrowUpRight, GithubLogo, Globe } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import type { ProjectData } from "../portfolio.types";
import { MediaCarousel } from "./MediaCarousel";
import { TagList } from "./TagList";

// Big front-of-wheel card: title and status, full-width media, tags, summary plus optional detail paragraphs, links pinned to the bottom. `active` is false while the card sits on the side of the wheel.
export function ProjectCard({
  project,
  active,
}: {
  project: ProjectData;
  active: boolean;
}) {
  const inProgress = project.status === "in_progress";
  const statusLabel = inProgress ? "In progress" : "Complete";
  const statusClass = inProgress ? "text-amber" : "text-emerald";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-muted-line/25 bg-surface shadow-card">
      <header className="flex items-center justify-between gap-4 border-b border-muted-line/20 px-5 py-3.5 sm:px-6">
        <h3 className="min-w-0 truncate font-mono text-xl font-medium text-ink-text sm:text-2xl">
          {project.title}
        </h3>
        <span
          className={cn(
            "flex shrink-0 items-center gap-2 font-mono text-[13px]",
            statusClass,
          )}
        >
          <span className="size-2 rounded-full bg-current" />
          <span className="hidden sm:inline">{statusLabel}</span>
        </span>
      </header>

      <div className="border-b border-muted-line/20 px-4 pt-4 pb-2 [--media-h:19rem] sm:[--media-h:21rem] xl:[--media-h:22rem]">
        <MediaCarousel
          media={project.media}
          title={project.title}
          active={active}
        />
      </div>

      {project.tags.length > 0 && <TagList tags={project.tags} />}

      <div className="@container flex flex-1 flex-col px-5 py-5 sm:px-6">
        <div className="max-w-prose space-y-3 text-base leading-7 text-ink-text/80">
          <p>
            {project.summary}
          </p>
          {project.details?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {(project.repositoryUrl || project.demoUrl) && (
          <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row">
            {project.repositoryUrl && (
              <a href={project.repositoryUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                <GithubLogo size={18} weight="fill" />
                See the code
                <ArrowUpRight size={16} weight="bold" />
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                <Globe size={18} weight="bold" />
                Try the demo
                <ArrowUpRight size={16} weight="bold" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
