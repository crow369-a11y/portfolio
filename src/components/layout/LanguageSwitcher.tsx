import Link from "next/link";
import type { Locale } from "@/i18n/config";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const otherLocale = locale === "ru" ? "en" : "ru";

  return (
    <div className="language-switcher" aria-label="Language">
      <span className={locale === "ru" ? "language-active" : ""} aria-current={locale === "ru" ? "true" : undefined}>RU</span>
      <span className="language-divider">/</span>
      <Link href={`/${otherLocale}`} hrefLang={otherLocale} aria-label={otherLocale === "en" ? "Switch to English" : "Переключить на русский"}>
        {otherLocale.toUpperCase()}
      </Link>
    </div>
  );
}
