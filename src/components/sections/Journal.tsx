import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { posts } from "@/data/posts";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Journal({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  return (
    <section id="journal" className="content-section journal-section">
      <Reveal>
        <SectionTitle
          eyebrow={dictionary.journal.eyebrow}
          title={dictionary.journal.title}
          description={dictionary.journal.description}
        />
      </Reveal>
      <div className="journal-grid">
        {posts.map((post, index) => (
          <Reveal key={post.id} delay={index * 0.08}>
            <article className="journal-card">
              <div className="journal-card-topline">
                <span>{post.category}</span>
                <span>{post.dateLabel[locale]}</span>
              </div>
              <div>
                <h3>{post.title[locale]}</h3>
                <p>{post.description[locale]}</p>
              </div>
              <span className="journal-coming-soon">{dictionary.journal.comingSoon}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
