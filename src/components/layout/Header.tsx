import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

export default function Header({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  return (
    <header className="site-header">
      <Link className="wordmark" href={`/${locale}`} aria-label="Go to homepage">
        VF<span> / </span>ARCHIVE
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#about">{dictionary.nav.about}</a>
        <a href="#projects">{dictionary.nav.projects}</a>
        <a href="#journal">{dictionary.nav.journal}</a>
        <a href="#contact">{dictionary.nav.contact}</a>
      </nav>

      <LanguageSwitcher locale={locale} />
    </header>
  );
}
