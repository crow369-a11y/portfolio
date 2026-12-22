import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export default function Footer({ dictionary, locale }: { dictionary: Dictionary; locale: Locale }) {
  return (
    <footer className="site-footer">
      <a className="wordmark" href={`/${locale}`}>VF<span> / </span>ARCHIVE</a>
      <p>{dictionary.footer.note}</p>
      <a href="#top" className="back-to-top">{dictionary.footer.backToTop}</a>
      <span className="copyright">© {new Date().getFullYear()}</span>
    </footer>
  );
}
