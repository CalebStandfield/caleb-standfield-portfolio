import { copy, experience } from "@/content/profile.content";
import { Highlight } from "./Highlight";
import { SectionHeading } from "./SectionHeading";

// Work history, one card per job: company, role and dates, then what was built.
export function ExperienceSection() {
  return (
    <section id="experience" data-stage="experience" className="section">
      <SectionHeading title={copy.experience.title} systemAnchor="experience" />

      <div className="mt-8 sm:mt-12 space-y-6">
        {experience.map((job) => (
          <article key={job.company} className="rounded-2xl border border-muted-line/25 bg-surface/55 p-6 sm:p-8">
            <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-medium text-ink-text">
                <Highlight>{job.company}</Highlight>, {job.role}
              </h3>
              <p className="font-mono text-sm text-muted-line">{job.dates}</p>
            </header>
            <ul className="mt-6 list-disc space-y-3 pl-4 text-base leading-7 text-ink-text marker:text-muted-line">
              {job.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
