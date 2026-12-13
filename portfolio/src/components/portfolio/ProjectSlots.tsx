import { copy, projectSlots } from "@/content/profile.content";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./projects/ProjectCard";
import { ProjectWheel } from "./projects/ProjectWheel";

export function ProjectSlots() {
  return (
    <section
      id="projects"
      data-stage="projects"
      className="section"
    >
      <SectionHeading
        title={copy.projects.title}
        description={copy.projects.intro}
        systemAnchor="projects"
      />

      <div className="mt-8 sm:mt-12">
        <ProjectWheel
          items={projectSlots}
          getKey={(project) => project.id}
          label="Projects"
          renderItem={(project, { active }) => (
            <ProjectCard project={project} active={active} />
          )}
        />
      </div>
    </section>
  );
}
