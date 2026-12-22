# Varvara Portfolio — starter

A bilingual personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS 4 and Motion for React.

## Requirements

- Node.js 20.9 or newer
- npm
- VS Code (recommended)

## Run locally

Open this folder in VS Code, then open its integrated terminal:

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root page redirects to `/ru`.

For a production build:

```bash
npm run typecheck
npm run build
```

## Where to edit things

| What you want to change | File |
|---|---|
| Russian and English interface text | `src/i18n/dictionaries.ts` |
| Projects and their descriptions | `src/data/projects.ts` |
| Journal cards | `src/data/posts.ts` |
| Telegram, GitHub and email links | `src/data/contacts.ts` |
| Colours, spacing, typography and responsive styles | `src/app/globals.css` |
| Main page sections and their order | `src/app/[locale]/page.tsx` |
| Header/navigation | `src/components/layout/Header.tsx` |
| A project card's appearance | `src/components/ui/ProjectCard.tsx` |

## Project structure

```text
src/
├── app/
│   ├── [locale]/       # Localized pages: /ru and /en
│   ├── globals.css     # Global styles and design tokens
│   └── page.tsx        # Redirects / to /ru
├── components/
│   ├── layout/         # Header, footer and language switcher
│   ├── sections/       # Hero, about, projects, journal, contacts
│   └── ui/             # Reusable UI: reveal, section title, cards, filters
├── data/               # Content: projects, posts and social links
├── i18n/               # Locale settings and dictionaries
└── types/              # Shared TypeScript types
```

## Add a project

1. Open `src/data/projects.ts`.
2. Copy one project object and give it a unique `id` and `number`.
3. Choose a category: `development`, `design` or `experiments`.
4. Add Russian and English descriptions.
5. Add technologies and set its status to `inProgress` or `planned`.
6. Add a public URL when the project is ready, otherwise leave `url: null`.

The project grid and category filters update from this data automatically.

## Add a journal entry

Add an object to `src/data/posts.ts`. Each entry has Russian and English title, description and date label fields. A full article/blog route is intentionally not included yet; it can be added when there is real content to publish.

## Change the language text

Edit the `ru` and `en` objects in `src/i18n/dictionaries.ts`. The language switcher navigates between `/ru` and `/en`.

## Personalize before publishing

- Replace example links in `src/data/contacts.ts`.
- Replace the example email in `src/components/sections/Contacts.tsx`.
- Replace placeholder project and journal content.
- Add images to `public/images/` when ready.
- Review the page on a phone and desktop.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel and import the repository.
3. Keep the detected Next.js settings and deploy.
4. Every push to the connected production branch can trigger a new deployment.

No environment variables are required for this starter.

## Notes

- This is a content-first starter: the first version stores content in TypeScript files. A CMS or Markdown/MDX article system can be added later if the site grows.
- The animation wrapper uses `useReducedMotion` so visitors who request reduced motion get a calmer experience.
