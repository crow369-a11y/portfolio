
import type { Locale } from "@/i18n/config";

export type ProjectCategory = "development" | "design" | "experiments";

export type Project = {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  description: Record<Locale, string>;
  technologies: string[];
  status: "inProgress" | "planned";
  url: string | null;

  // Additional project information
  featured?: boolean;
  contribution?: Record<Locale, string[]>;
};

export type Post = {
  id: string;
  category: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  dateLabel: Record<Locale, string>;
};
