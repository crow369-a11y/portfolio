"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Project, ProjectCategory } from "@/types";
import type { Dictionary } from "@/i18n/dictionaries";
import ProjectCard from "@/components/ui/ProjectCard";

type FilterKey = "all" | ProjectCategory;

type ProjectGridProps = {
  projects: Project[];
  locale: Locale;
  labels: Dictionary["projects"];
};

export default function ProjectGrid({ projects, locale, labels }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: labels.filters.all },
    { key: "development", label: labels.filters.development },
    { key: "design", label: labels.filters.design },
    { key: "experiments", label: labels.filters.experiments },
  ];

  const visibleProjects = activeFilter === "all"
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <div className="project-filters" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            className={activeFilter === filter.key ? "filter-button filter-active" : "filter-button"}
            key={filter.key}
            type="button"
            onClick={() => setActiveFilter(filter.key)}
            aria-pressed={activeFilter === filter.key}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} locale={locale} labels={labels} />
        ))}
      </div>
    </>
  );
}
