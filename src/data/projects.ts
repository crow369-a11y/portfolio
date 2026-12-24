import type { Project } from "@/types";

// Add or edit projects here.
export const projects: Project[] = [
  {
    id: "ai-duck",
    number: "01",
    title: "AI Duck",
    category: "development",
    featured: true,

    description: {
      ru: "AI-powered помощник для работы с базой знаний образовательной платформы. MVP объединяет локальные языковые модели, векторные представления текста и семантический поиск.",
      en: "An AI-powered assistant for working with an educational platform's knowledge base. The MVP combines local language models, text embeddings and semantic search.",
    },

    technologies: [
      "Python",
      "FastAPI",
      "Ollama",
      "Multilingual E5",
      "Embeddings",
      "Vector Search",
    ],

    contribution: {
      ru: [
        "Интеграция Ollama для создания текстовых эмбеддингов.",
        "Работа с multilingual-e5-large.",
        "Реализация и тестирование сравнения векторов.",
        "Проверка семантического сходства пользовательских запросов.",
        "Работа над поиском релевантных ответов по базе знаний.",
      ],
      en: [
        "Integrated Ollama for generating text embeddings.",
        "Worked with the multilingual-e5-large model.",
        "Implemented and tested vector similarity calculations.",
        "Evaluated semantic similarity between user queries.",
        "Worked on retrieving relevant information from the knowledge base.",
      ],
    },

    status: "inProgress",
    url: null,
  },

  {
    id: "reedir",
    number: "02",
    title: "Reedir",
    category: "development",

    description: {
      ru: "Концепция приложения для работы с текстом и PDF-документами. Проект предполагает создание удобного инструмента для чтения и обработки документов.",
      en: "An application concept for working with text and PDF documents, focused on creating a convenient document reading and processing tool.",
    },

    technologies: ["Python", "PyQt6", "PDF"],

    status: "inProgress",
    url: null,
  },

  {
    id: "taskflow",
    number: "03",
    title: "TaskFlow",
    category: "development",

    description: {
      ru: "Проект для практики командной разработки, работы с Git, управления задачами и организации процесса разработки.",
      en: "A project for practicing collaborative development, Git workflows, task management and software development organization.",
    },

    technologies: ["C++", "Git", "GitHub"],

    status: "inProgress",
    url: null,
  },

  {
    id: "visual-notes",
    number: "04",
    title: "Visual Notes",
    category: "experiments",

    description: {
      ru: "Эксперименты с визуальными системами, типографикой, геометрией и цифровой эстетикой.",
      en: "Experiments with visual systems, typography, geometry and digital aesthetics.",
    },

    technologies: ["UI", "Typography", "Research"],

    status: "planned",
    url: null,
  },
];
