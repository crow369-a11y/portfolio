import type { Locale } from "@/i18n/config";

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { about: string; projects: string; journal: string; contact: string };
  hero: {
    eyebrow: string;
    titleLineOne: string;
    titleLineTwo: string;
    role: string;
    description: string;
    explore: string;
    location: string;
    scrollHint: string;
  };
  about: { eyebrow: string; title: string; paragraphs: string[]; note: string };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    filters: { all: string; development: string; design: string; experiments: string };
    open: string;
    inProgress: string;
    planned: string;
  };
  journal: { eyebrow: string; title: string; description: string; comingSoon: string; items: { category: string; title: string; description: string }[] };
  contact: { eyebrow: string; title: string; description: string; write: string; socials: string };
  footer: { note: string; backToTop: string };
};

export const dictionaries: Record<Locale, Dictionary> = {
  ru: {
    meta: {
      title: "Варвара Федотова — портфолио",
      description: "Личное пространство Варвары Федотовой: разработка, проекты, идеи и заметки.",
    },
    nav: { about: "Обо мне", projects: "Проекты", journal: "Заметки", contact: "Контакты" },
    hero: {
      eyebrow: "ПОРТФОЛИО · ТОМ 01",
      titleLineOne: "Варвара",
      titleLineTwo: "Федотова.",
      role: "Разработка · Исследование · Творчество",
      description: "Изучаю технологии, создаю проекты и собираю идеи на пересечении IT, дизайна и символизма.",
      explore: "Исследовать пространство",
      location: "Открыта новым идеям и сотрудничеству",
      scrollHint: "ПРОКРУТИТЕ ВНИЗ",
    },
    about: {
      eyebrow: "01 / ОБО МНЕ",
      title: "Интерес к устройству\nмира и вещей.",
      paragraphs: [
        "Я начинающий разработчик и человек, которому интересно разбираться, как всё устроено — от программного кода до визуальных систем и культурных символов.",
        "Мне нравится учиться через практику: придумывать проекты, исследовать инструменты и постепенно превращать идеи в работающие вещи.",
      ],
      note: "Сейчас изучаю веб-разработку, C++ и инструменты для создания цифровых продуктов.",
    },
    projects: {
      eyebrow: "02 / ИЗБРАННОЕ",
      title: "Проекты и эксперименты.",
      description: "Небольшой архив того, что я создаю, изучаю и пробую. Некоторые проекты ещё в процессе — и это тоже часть пути.",
      filters: { all: "Все", development: "Разработка", design: "Дизайн", experiments: "Эксперименты" },
      open: "Подробнее",
      inProgress: "В процессе",
      planned: "В планах",
    },
    journal: {
      eyebrow: "03 / ЖУРНАЛ",
      title: "Заметки на полях.",
      description: "Мысли о технологиях, обучении, инструментах и вещах, которые хочется исследовать глубже.",
      comingSoon: "СКОРО",
      items: [
        { category: "LEARNING LOG", title: "Как я учусь создавать цифровые проекты", description: "Небольшие заметки о процессе, ошибках и открытиях." },
        { category: "TECH NOTES", title: "Инструменты, которые остаются со мной", description: "Список технологий и приложений, с которыми я экспериментирую." },
        { category: "VISUAL CULTURE", title: "Символы, формы и цифровая эстетика", description: "Наблюдения на стыке визуального языка и технологий." },
      ],
    },
    contact: {
      eyebrow: "04 / КОНТАКТЫ",
      title: "Давайте создадим\nчто-нибудь интересное.",
      description: "Открыта к профессиональному общению, обмену идеями и совместным проектам.",
      write: "Написать мне",
      socials: "Найти меня в сети",
    },
    footer: { note: "Личный архив идей и проектов.", backToTop: "Наверх ↑" },
  },
  en: {
    meta: {
      title: "Varvara Fedotova — Portfolio",
      description: "The personal space of Varvara Fedotova: development, projects, ideas and notes.",
    },
    nav: { about: "About", projects: "Projects", journal: "Journal", contact: "Contact" },
    hero: {
      eyebrow: "PORTFOLIO · VOL. 01",
      titleLineOne: "Varvara",
      titleLineTwo: "Fedotova.",
      role: "Development · Research · Creativity",
      description: "Exploring technology, building projects and collecting ideas where IT, design and symbolism meet.",
      explore: "Explore this space",
      location: "Open to new ideas and collaboration",
      scrollHint: "SCROLL TO EXPLORE",
    },
    about: {
      eyebrow: "01 / ABOUT",
      title: "Curious about how\nthe world is made.",
      paragraphs: [
        "I am an aspiring developer and a curious person interested in how things work — from source code to visual systems and cultural symbols.",
        "I enjoy learning by doing: coming up with projects, exploring tools and gradually turning ideas into things that work.",
      ],
      note: "Currently exploring web development, C++ and tools for building digital products.",
    },
    projects: {
      eyebrow: "02 / SELECTED WORK",
      title: "Projects & experiments.",
      description: "A small archive of things I build, study and explore. Some projects are still in progress — that is part of the process, too.",
      filters: { all: "All", development: "Development", design: "Design", experiments: "Experiments" },
      open: "Learn more",
      inProgress: "In progress",
      planned: "Planned",
    },
    journal: {
      eyebrow: "03 / JOURNAL",
      title: "Notes in the margins.",
      description: "Thoughts on technology, learning, tools and subjects worth exploring more deeply.",
      comingSoon: "COMING SOON",
      items: [
        { category: "LEARNING LOG", title: "Learning to build digital projects", description: "Small notes on the process, mistakes and discoveries." },
        { category: "TECH NOTES", title: "Tools that stay with me", description: "A list of technologies and apps I am experimenting with." },
        { category: "VISUAL CULTURE", title: "Symbols, shapes and digital aesthetics", description: "Observations where visual language meets technology." },
      ],
    },
    contact: {
      eyebrow: "04 / CONTACT",
      title: "Let's make\nsomething interesting.",
      description: "Open to professional conversations, exchanging ideas and collaborative projects.",
      write: "Get in touch",
      socials: "Find me online",
    },
    footer: { note: "A personal archive of ideas and projects.", backToTop: "Back to top ↑" },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
