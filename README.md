# Junxiao Guo (`cyborgoat`) — Portfolio & Blog

Source repository for **[cyborgoat.com](https://www.cyborgoat.com)** — the personal website, project catalog, and technical blog of **Junxiao Guo**, an AI developer and software engineer working on language models, AI agents, and everyday developer tools.

- **Live site:** [www.cyborgoat.com](https://www.cyborgoat.com)
- **Writing:** [www.cyborgoat.com/blog](https://www.cyborgoat.com/blog) ([RSS feed](https://www.cyborgoat.com/rss.xml))
- **Projects:** [www.cyborgoat.com/project](https://www.cyborgoat.com/project)
- **Weekly briefings:** [weekly-frontier.cyborgoat.com](https://weekly-frontier.cyborgoat.com/)

---

## About

I lead a team working on language models and AI agents—building agent frameworks, optimizing models, and engineering practical AI workflows for everyday software. I work across the stack with **Python**, **TypeScript**, **Java**, and **Rust**, alongside **PostgreSQL** and **SQLite**, shipping desktop apps, web apps, and backend services.

- **Education:** M.S. in Electrical & Computer Engineering, Carnegie Mellon University (CMU); B.S. in Physics, Drexel University.
- **Contact:** [GitHub (@cyborgoat)](https://github.com/cyborgoat) · [LinkedIn (junxiaog)](https://linkedin.com/in/junxiaog)

---

## Projects

### Selected Projects

| Project | Description | Stack / Tags |
| :--- | :--- | :--- |
| **[Arbor](https://github.com/cyborgoat/arbor)** | Local-first desktop learning workspace: map questions into a concept graph, attach notes and files, and track mastery offline (optional OpenAI-compatible AI). | Tauri v2, React, Learning, Local-first |
| **[Skills Enhanced](https://github.com/cyborgoat/skills-enhanced)** | Installable Agent Skills for Claude Code, Codex, and compatible agents—PowerPoint, Altair charts, README writing, and product docs. | Agent Skills, CLI, Python, Docs |
| **[Weekly Frontier](https://weekly-frontier.cyborgoat.com/)** | Weekly reading companion covering AI, technology, politics, finance, science, and business—collecting publisher feeds daily into concise, source-linked briefings with Atom/RSS feeds. | News, Automation, RSS, Markdown |
| **[Quizzy](https://github.com/cyborgoat/quizzy)** | Local-only desktop quiz app for organizing study goals, attempt history, mistake logs, and integrated Markdown notes. | Tauri v2, React, Local-first |

### More Projects

- **[Team Orbit](https://github.com/cyborgoat/teamorbit)** — Self-hosted collaboration backend (NestJS, Prisma + SQLite, JWT RBAC, Socket.io, React console, typed client) for ~100-member teams.
- **[NTOPIA](https://github.com/cyborgoat/ntopia)** — Desktop team hub client for Team Orbit, plus offline todos, Markdown notes, and branded email composition (Tauri v2).
- **[QuizHub](https://github.com/cyborgoat/quizhub)** — Curated multilingual quizzes and knowledge notes for Quizzy, with Atom feeds and JSON manifests.
- **[mdmailer](https://github.com/cyborgoat/mdmailer)** — Node.js CLI converting Markdown into branded HTML emails, `.eml` files, and QR-coded PNG cards.
- **[Nest](https://github.com/cyborgoat/nest)** — Local-first desktop knowledge workspace with retrieval-augmented chat over Markdown packs.
- **[Finch](https://github.com/cyborgoat/finch)** — Local voice transcription app using Qwen3-ASR-1.7B with FastAPI, TanStack Start, speaker diarization, and voiceprint profiles.
- **[Cubicles](https://github.com/cyborgoat/cubicles)** — Python agent workbench with persistent sessions, inspectable workflows, explicit tool approvals, and CLI/web interfaces.
- **[Curated RSS Feeds](https://github.com/cyborgoat/curated-rss-feeds)** — Subject-browsable public RSS/Atom/RDF catalog with OPML downloads.
- **[Swarm](https://github.com/cyborgoat/swarm)** — CLI-based agent for web browsing, automation, and deep research with LLM integration.
- **[AOD-DC-Net](https://github.com/cyborgoat/AOD-DC-Net)** — End-to-end image dehazing with a lightweight CNN and dark channel prior.
- **[Omnichat](https://github.com/cyborgoat/omnichat)** — Multi-provider AI chat application.

Full catalog metadata lives in [data/projects.ts](data/projects.ts).

---

## Writing

Articles are authored as Markdown files with YAML frontmatter under [data/posts/](data/posts/) and rendered with GitHub Flavored Markdown, KaTeX math, syntax highlighting, Mermaid diagrams, and local SVG/media embeds.

Topics covered:
- `data/posts/ai-agents/` — Agentic AI, always-on personal agents, loop engineering, and CLI-first agent interfaces
- `data/posts/anthropic-analysis/` — Analysis of Anthropic standards and systems (e.g., Model Hardware Standard)
- `data/posts/llm/` — Large language models (Kimi K2, AlphaEvolve, LLaMA)
- `data/posts/deep-learning/` & `data/posts/machine-learning/` — Core ML/DL foundations and algorithms
- `data/posts/the-know-how/` — Product quality, engineering, and building AI-native software

---

## Tech Stack & Structure

- **Framework:** Next.js 16 (App Router, static export to `out/`), React 19, TypeScript
- **Styling & UI:** Tailwind CSS v4, Radix UI / shadcn UI, Geist font, `next-themes`
- **Content Pipeline:** `gray-matter`, `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `rehype-raw`, `mermaid`, `react-syntax-highlighter`
- **Hosting:** Cloudflare Pages (`wrangler.toml`, deployed via [.github/workflows/deploy.yml](.github/workflows/deploy.yml))

```text
.
├── app/                 # Next.js App Router pages (/, /blog, /project, rss.xml, sitemap.xml)
├── components/          # Layout, UI primitives, and Markdown/Mermaid renderers
├── data/
│   ├── posts/           # Markdown blog posts grouped by topic
│   ├── projects.ts      # Project catalog and featured selection
│   └── site.ts          # Profile, links, and site metadata
├── lib/                 # Post loading and formatting utilities
├── public/images/       # Static images, portraits, and post illustrations
└── wrangler.toml        # Cloudflare Pages output configuration
```

---

## Local Development

Requires **Node.js 22+** (matching CI in [.github/workflows/deploy.yml](.github/workflows/deploy.yml)). Run commands from the repository root:

```bash
npm ci
npm run dev
```

Available scripts from [package.json](package.json):

```bash
npm run dev           # Start local dev server (Next.js + Turbopack)
npm run lint          # Run ESLint across the repository
npm run build         # Generate static export in out/
npm run pages:deploy  # Build and deploy out/ to Cloudflare Pages via Wrangler
```

Pushes to `main` automatically build and deploy `out/` to Cloudflare Pages via GitHub Actions.

---

## License

Licensed under the [Apache License 2.0](LICENSE).
