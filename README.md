<div align="center">

# 0xNEKO

**A personal space for code, ideas, and everything in between.**

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Deploy](https://github.com/Chtx666/0xneko.dpdns.org/actions/workflows/deploy.yml/badge.svg)](https://github.com/Chtx666/0xneko.dpdns.org/actions/workflows/deploy.yml)

[**Visit 0xNEKO →**](https://0xneko.dpdns.org)

</div>

<p align="center">
  <a href="README.zh-tw.md">繁體中文</a> | <strong>English</strong>
</p>

---

## About

**0xNEKO** is my personal blog — a place to document what I build, learn, read, and think about.

Its writing ranges from competitive programming and software development to literature, philosophy, and observations of everyday life. The site is built with [Astro](https://astro.build/) and adapted from [AstroPaper](https://github.com/satnaing/astro-paper), with a focus on a quiet reading experience, fast delivery, and maintainable content.

## What you'll find

- **Programming & OI** — problem-solving notes, algorithms, and technical experiments.
- **Software development** — tools, workflows, Linux, and things learned while building projects.
- **Literature & philosophy** — essays, short writing, and questions about people and society.

The blog is a work in progress; its content and structure evolve over time.

## Features

- **Bilingual content** — Traditional Chinese (\`zh-TW\`) and English, with locale-aware routes and a language switcher.
- **Fast full-text search** — powered by [Pagefind](https://pagefind.app/).
- **Readable technical writing** — Markdown and MDX, syntax highlighting, callouts, and KaTeX mathematics.
- **Dynamic social previews** — per-post Open Graph images generated with Satori and Sharp.
- **Reading navigation** — table of contents, tags, archives, pagination, and adjacent-post links.
- **Theme controls** — persistent light and dark modes.
- **Feeds and discovery** — RSS feed, sitemap, and SEO metadata.
- **Responsive and accessible UI** — keyboard-friendly navigation and layouts for different screen sizes.
- **Static deployment** — generated pages served through GitHub Pages; no application server is required.

## Tech stack

| Technology                                                                             | Role                               |
| -------------------------------------------------------------------------------------- | ---------------------------------- |
| [Astro](https://astro.build/)                                                          | Static site framework              |
| [AstroPaper](https://github.com/satnaing/astro-paper)                                  | Original blog theme and foundation |
| [TypeScript](https://www.typescriptlang.org/)                                          | Type-safe application code         |
| [Tailwind CSS](https://tailwindcss.com/)                                               | Styling                            |
| [Pagefind](https://pagefind.app/)                                                      | Build-time full-text search        |
| [KaTeX](https://katex.org/)                                                            | Mathematical typesetting           |
| [Shiki](https://shiki.style/)                                                          | Code syntax highlighting           |
| [Satori](https://github.com/vercel/satori) + [Sharp](https://sharp.pixelplumbing.com/) | Open Graph image generation        |
| GitHub Actions + GitHub Pages                                                          | CI and deployment                  |

## Run locally

### Requirements

- [Node.js](https://nodejs.org/) **22.12.0 or later**
- [pnpm](https://pnpm.io/) (the repository's CI uses pnpm)

### Setup

\`\`\`bash
git clone https://github.com/Chtx666/0xneko.dpdns.org.git
cd 0xneko.dpdns.org

pnpm install
pnpm dev
\`\`\`

Open [http://localhost:4321](http://localhost:4321).

### Available scripts

| Command               | Description                                                              |
| --------------------- | ------------------------------------------------------------------------ |
| \`pnpm dev\`          | Start the local development server                                       |
| \`pnpm build\`        | Run Astro checks, build the site, and generate the Pagefind search index |
| \`pnpm preview\`      | Preview the production build locally                                     |
| \`pnpm lint\`         | Run ESLint                                                               |
| \`pnpm format:check\` | Check formatting with Prettier                                           |
| \`pnpm format\`       | Format the codebase                                                      |
| \`pnpm sync\`         | Synchronize Astro types and generated content types                      |

> **Note:** Search indexing is part of the production build. Run \`pnpm build\` at least once if you want to test search locally.

## Project structure

\`\`\`text
.
├── public/ # Static assets, fonts, favicon, and images
├── src/
│ ├── assets/ # Icons and image assets
│ ├── components/ # Reusable Astro components
│ ├── content/
│ │ ├── posts/<locale>/ # Posts, one directory per language
│ │ └── pages/<locale>/ # Static pages, one directory per language
│ ├── i18n/ # Locale definitions and translations
│ ├── layouts/ # Shared page layouts
│ ├── pages/ # File-based routes
│ ├── scripts/ # Client-side behavior
│ ├── styles/ # Global, theme, and typography styles
│ └── utils/ # Content and routing utilities
├── astro-paper.config.ts # Site identity and feature configuration
├── astro.config.ts # Astro, Markdown, and integration setup
└── package.json # Scripts and dependencies
\`\`\`

## Writing posts

Add a \`.md\` or \`.mdx\` file to the appropriate content directory:

- Traditional Chinese: \`src/content/posts/zh-tw/\`
- English: \`src/content/posts/en/\`

Each language lives under its own URL prefix (\`/zh-tw/\`, \`/en/\`), and \`/\` renders the default language's home page. To add a language, add \`src/i18n/lang/<locale>.ts\`, list the locale in \`src/i18n/locales.ts\`, and add matching directories under \`src/content/posts/\` and \`src/content/pages/\`.

A minimal post looks like this:

\`\`\`md
---

title: "A new note"
pubDatetime: 2026-12-19
description: "A short summary of the post."
tags:

- programming

---

Write your post here. Markdown, MDX, code blocks, and KaTeX are supported.
\`\`\`

The content schema also supports fields such as \`author\`, \`featured\`, \`draft\`, \`modDatetime\`, and \`ogImage\`. Posts are discovered automatically from their respective directories.

## Deployment

The \`Deploy to GitHub Pages\` workflow builds and deploys the \`main\` branch on every push. It can also be started manually from the **Actions** tab.

The repository's CI workflow checks pull requests by running linting, formatting checks, and a production build.

The canonical site URL and most blog features are configured in \`astro-paper.config.ts\`. Locale routing and Markdown processing are configured in \`astro.config.ts\`.

## Acknowledgements

- [AstroPaper](https://github.com/satnaing/astro-paper) — the foundation this site is adapted from.
- [Astro](https://astro.build/) — the framework powering the site.
- The maintainers of the open-source tools listed above.

## License

This project is licensed under the [MIT License](LICENSE). The upstream AstroPaper project is credited to its original author, [Sat Naing](https://satna.ing).
