import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { projects } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectGrid from "@/components/ui/ProjectGrid";

export default function Projects({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  return (
    <section id="projects" className="content-section projects-section">
      <Reveal>
        <SectionTitle
          eyebrow={dictionary.projects.eyebrow}
          title={dictionary.projects.title}
          description={dictionary.projects.description}
        />
      </Reveal>
      <Reveal delay={0.1}>
        <ProjectGrid projects={projects} locale={locale} labels={dictionary.projects} />
      </Reveal>
    </section>
  );
}
