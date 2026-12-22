import type { Dictionary } from "@/i18n/dictionaries";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";

export default function About({ dictionary }: { dictionary: Dictionary }) {
  return (
    <section id="about" className="content-section about-section">
      <Reveal>
        <SectionTitle eyebrow={dictionary.about.eyebrow} title={dictionary.about.title} />
      </Reveal>
      <div className="about-content">
        <Reveal className="about-copy">
          {dictionary.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Reveal>
        <Reveal className="about-note" delay={0.12}>
          <span className="note-symbol">✳</span>
          <p>{dictionary.about.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
