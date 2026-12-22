import type { Post } from "@/types";

// These are placeholder journal entries. Replace them when you are ready to publish.
export const posts: Post[] = [
  {
    id: "learning-log",
    category: "LEARNING LOG",
    title: {
      ru: "Как я учусь создавать цифровые проекты",
      en: "Learning to build digital projects",
    },
    description: {
      ru: "Небольшие заметки о процессе, ошибках и открытиях.",
      en: "Small notes on the process, mistakes and discoveries.",
    },
    dateLabel: { ru: "СКОРО", en: "COMING SOON" },
  },
  {
    id: "tech-notes",
    category: "TECH NOTES",
    title: {
      ru: "Инструменты, которые остаются со мной",
      en: "Tools that stay with me",
    },
    description: {
      ru: "Технологии и приложения, с которыми я экспериментирую.",
      en: "Technologies and apps I am experimenting with.",
    },
    dateLabel: { ru: "СКОРО", en: "COMING SOON" },
  },
  {
    id: "visual-culture",
    category: "VISUAL CULTURE",
    title: {
      ru: "Символы, формы и цифровая эстетика",
      en: "Symbols, shapes and digital aesthetics",
    },
    description: {
      ru: "Наблюдения на стыке визуального языка и технологий.",
      en: "Observations where visual language meets technology.",
    },
    dateLabel: { ru: "СКОРО", en: "COMING SOON" },
  },
];
