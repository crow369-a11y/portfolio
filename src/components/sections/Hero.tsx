import type { Dictionary } from "@/i18n/dictionaries";
import Reveal from "@/components/ui/Reveal";

function GeometryMark() {
  return (
    <svg className="geometry-mark" viewBox="0 0 420 420" fill="none" aria-hidden="true">
      <circle cx="210" cy="210" r="174" />
      <circle cx="210" cy="210" r="124" />
      <circle cx="210" cy="210" r="74" />
      <path d="M210 24 371 303H49L210 24Z" />
      <path d="M210 396 49 117H371L210 396Z" />
      <path d="M36 210H384M210 36V384" />
      <circle cx="210" cy="210" r="8" className="geometry-core" />
    </svg>
  );
}

export default function Hero({ dictionary }: { dictionary: Dictionary }) {
  return (
    <section className="hero-section" id="top">
      <div className="hero-grid-line" aria-hidden="true" />
      <div className="hero-copy">
        <Reveal>
          <p className="eyebrow hero-eyebrow">{dictionary.hero.eyebrow}</p>
          <h1 className="hero-title">
            {dictionary.hero.titleLineOne}<br />
            <span>{dictionary.hero.titleLineTwo}</span>
          </h1>
          <p className="hero-role">{dictionary.hero.role}</p>
          <p className="hero-description">{dictionary.hero.description}</p>
          <a className="text-link" href="#about">{dictionary.hero.explore}<span> ↘</span></a>
        </Reveal>
      </div>

      <Reveal className="hero-art-wrap" delay={0.15}>
        <div className="hero-art-label">FIG. 001 <span>— STUDIES IN FORM</span></div>
        <GeometryMark />
        <div className="hero-art-caption">A PERSONAL<br />DIGITAL SPACE</div>
      </Reveal>

      <div className="hero-bottomline">
        <span>© {new Date().getFullYear()} · VARVARA FEDOTOVA</span>
        <span>{dictionary.hero.location}</span>
        <span>{dictionary.hero.scrollHint} ↓</span>
      </div>
    </section>
  );
}
