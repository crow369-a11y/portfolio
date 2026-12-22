import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Journal from "@/components/sections/Journal";
import Contacts from "@/components/sections/Contacts";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const locale = rawLocale;
  const dictionary = getDictionary(locale);

  return (
    <>
      <Header locale={locale} dictionary={dictionary} />
      <main>
        <Hero dictionary={dictionary} />
        <About dictionary={dictionary} />
        <Projects dictionary={dictionary} locale={locale} />
        <Journal dictionary={dictionary} locale={locale} />
        <Contacts dictionary={dictionary} />
      </main>
      <Footer dictionary={dictionary} locale={locale} />
    </>
  );
}
