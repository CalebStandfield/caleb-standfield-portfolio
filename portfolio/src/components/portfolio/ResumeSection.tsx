import { ArrowUpRight, DownloadSimple, FilePdf } from "@phosphor-icons/react";

import { resume, site } from "@/content/profile.content";
import { Highlight } from "./Highlight";
import { SectionHeading } from "./SectionHeading";

export function ResumeSection() {
  return (
    <section
      id="resume"
      data-stage="resume"
      className="scroll-mt-0 py-24 sm:py-28 lg:py-32"
    >
      <SectionHeading
        eyebrow="resume"
        title="Education and technical range"
        description="Key points from my resume, full resume viewable or downloadable below."
        systemAnchor="resume"
      />

      <div className="mt-10 overflow-hidden rounded-2xl border border-muted-line/25 bg-surface/55">
        <div className="border-b border-muted-line/20 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="font-heading text-xl font-semibold text-ink-text">
                {resume.education.school}
              </p>
              <p className="mt-1 text-lg text-orange">
                {resume.education.degree}
              </p>
            </div>
            <p className="font-mono text-sm text-muted-line">
              {resume.education.location}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {resume.education.details.map((detail) => (
              <span key={detail} className="chip text-ink-text">
                {detail}
              </span>
            ))}
            <span className="chip text-ink-text">
              {resume.education.graduation}
            </span>
            <span className="chip text-ink-text">
              {resume.education.gpa}
            </span>
          </div>
        </div>

        <div className="divide-y divide-muted-line/15">
          {resume.skills.map((group) => (
            <div
              key={group.label}
              className="grid gap-3 p-5 sm:grid-cols-[9rem_1fr] sm:p-6"
            >
              <h3 className="font-mono text-[13px] font-medium text-orange">
                {group.label}
              </h3>
              <p className="text-base leading-7 text-ink-text/80">
                {group.values.join(" / ")}
              </p>
            </div>
          ))}
          <div className="grid gap-3 p-5 sm:grid-cols-[9rem_1fr] sm:p-6">
            <h3 className="font-mono text-[13px] font-medium text-orange">
              Work experience
            </h3>
            <p className="text-base leading-7 text-ink-text/80">
              <Highlight>{resume.work}</Highlight>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
        >
          <FilePdf size={17} weight="bold" />
          View PDF
          <ArrowUpRight size={15} weight="bold" />
        </a>
        <a
          href={site.resumeUrl}
          download
          className="btn-secondary"
        >
          <DownloadSimple size={17} weight="bold" />
          Download resume
        </a>
      </div>
    </section>
  );
}
