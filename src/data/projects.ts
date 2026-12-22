import type { Project } from "@/types";

// Add or edit projects here. The page and project cards update automatically.
export const projects: Project[] = [
  {
    id: "reedir",
    number: "01",
    title: "Reedir",
    category: "development",
    description: {
      ru: "Концепция приложения для работы с текстом и PDF-документами. Здесь позже появятся скриншоты, описание функций и ссылка на репозиторий.",
      en: "A concept for an app focused on text and PDF documents. Screenshots, feature details and a repository link will be added here later.",
    },
    technologies: ["Python", "PyQt6", "PDF"],
    status: "inProgress",
    url: null,
  },
  {
    id: "taskflow",
    number: "02",
    title: "TaskFlow",
    category: "development",
    description: {
      ru: "Учебный проект для практики командной разработки, Git и организации задач.",
      en: "A learning project for practicing collaborative development, Git and task organization.",
    },
    technologies: ["C++", "Git", "GitHub"],
    status: "inProgress",
    url: null,
  },
  {
    id: "visual-notes",
    number: "03",
    title: "Visual Notes",
    category: "experiments",
    description: {
      ru: "Эксперименты с визуальными системами, типографикой, геометрией и цифровой эстетикой.",
      en: "Experiments with visual systems, typography, geometry and digital aesthetics.",
    },
    technologies: ["UI", "Typography", "Research"],
    status: "planned",
    url: null,
  },
];
