
import type { Locale } from "@/i18n/config";
import type { Project } from "@/types";
import type { Dictionary } from "@/i18n/dictionaries";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  labels: Dictionary["projects"];
};

export default function ProjectCard({
  project,
  locale,
  labels,
}: ProjectCardProps) {
  const isRussian = locale === "ru";

  const content = (
    <>
      <div className="project-card-topline">
        <span>
          {project.number} / {labels.filters[project.category].toUpperCase()}
        </span>

        <div className="project-card-badges">
          {project.featured && (
            <span className="project-featured">
              {isRussian ? "ИЗБРАННЫЙ ПРОЕКТ" : "FEATURED PROJECT"}
            </span>
          )}

          <span className="project-status">
            {project.status === "inProgress"
              ? labels.inProgress
              : labels.planned}
          </span>
        </div>
      </div>

      <div className="project-card-main">
        <h3>{project.title}</h3>
        <p>{project.description[locale]}</p>
      </div>

      {project.contribution && (
        <div className="project-contribution">
          <h4>
            {isRussian ? "МОЙ ВКЛАД" : "MY CONTRIBUTION"}
          </h4>

          <ul>
            {project.contribution[locale].map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="project-card-bottomline">
        <div className="tag-list">
          {project.technologies.map((technology) => (
            <span className="tag" key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <span className="project-open">
          {project.url ? `${labels.open} ↗` : "↗"}
        </span>
      </div>
    </>
  );

  const className = project.featured
    ? "project-card project-card-featured"
    : "project-card";

  if (project.url) {
    return (
      <a
        className={className}
        href={project.url}
        target="_blank"
        rel="noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <article className={`${className} project-card-static`}>
      {content}
    </article>
  );
}