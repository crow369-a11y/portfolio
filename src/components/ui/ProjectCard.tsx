import type { Locale } from "@/i18n/config";
import type { Project } from "@/types";
import type { Dictionary } from "@/i18n/dictionaries";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  labels: Dictionary["projects"];
};

export default function ProjectCard({ project, locale, labels }: ProjectCardProps) {
  const content = (
    <>
      <div className="project-card-topline">
        <span>{project.number} / {labels.filters[project.category].toUpperCase()}</span>
        <span className="project-status">
          {project.status === "inProgress" ? labels.inProgress : labels.planned}
        </span>
      </div>
      <div className="project-card-main">
        <h3>{project.title}</h3>
        <p>{project.description[locale]}</p>
      </div>
      <div className="project-card-bottomline">
        <div className="tag-list">
          {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
        <span className="project-open">{project.url ? `${labels.open} ↗` : "↗"}</span>
      </div>
    </>
  );

  if (project.url) {
    return <a className="project-card" href={project.url} target="_blank" rel="noreferrer">{content}</a>;
  }

  return <article className="project-card project-card-static">{content}</article>;
}
