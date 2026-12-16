# Junxiao (Robert) Guo (`cyborgoat`) — Portfolio & Blog

Source for **[cyborgoat.com](https://www.cyborgoat.com)**, the personal website and technical blog of **Junxiao (Robert) Guo**.

- **Live site:** [www.cyborgoat.com](https://www.cyborgoat.com)
- **Writing:** [www.cyborgoat.com/blog](https://www.cyborgoat.com/blog) ([RSS feed](https://www.cyborgoat.com/rss.xml))
- **Projects:** [www.cyborgoat.com/project](https://www.cyborgoat.com/project)
- **Weekly briefings:** [weekly-frontier.cyborgoat.com](https://weekly-frontier.cyborgoat.com/)

---

## About

I’m Robert, a software engineer leading a team working on language models and AI agents. I learn by building things and write to find the gaps in my understanding.

I want the tools I build to leave people more capable over time. I’m especially interested in how AI can help people understand a difficult idea, exercise their own judgment, and put what they’ve learned into practice.

- **Education:** M.S. in Electrical & Computer Engineering, Carnegie Mellon University (CMU); B.S. in Physics, Drexel University.
- **Contact:** [GitHub (@cyborgoat)](https://github.com/cyborgoat) · [LinkedIn (junxiaog)](https://linkedin.com/in/junxiaog)

---

## Projects

### Selected Projects

| Project | Description | Stack / Tags |
| :--- | :--- | :--- |
| **[Beam](https://beam.x21labs.com/)** | A keyboard-first launcher for apps, files, and folders on macOS and Windows. | Tauri, Rust, React, TypeScript |
| **[Finch](https://github.com/cyborgoat/finch)** | Record conversations, identify speakers, and turn transcripts into Markdown notes. | Tauri, Rust, React, Ollama |
| **[Arbor](https://github.com/cyborgoat/arbor)** | Map what you need to learn, connect concepts, and track your understanding. | Tauri, React, SQLite |
| **[Weekly Frontier](https://weekly-frontier.cyborgoat.com/)** | Weekly briefings on AI and other fields, with links to the original reporting. | Python, Next.js, RSS, Atom |

### More Projects

- **[Skills Enhanced](https://github.com/cyborgoat/skills-enhanced)** — Install individual skills for Claude Code, Codex, and compatible agents to build editable PowerPoint decks, plot data with Altair, or write READMEs and product documentation.
- **[Team Orbit](https://github.com/cyborgoat/teamorbit)** — A self-hosted backend for small teams to share news, organize events, and discuss ideas.
- **[NTOPIA](https://github.com/cyborgoat/ntopia)** — Follow Team Orbit announcements and discussions from the desktop.
- **[Quizzy](https://github.com/cyborgoat/quizzy)** — Practice quizzes from a local folder, set study goals, and review mistakes alongside Markdown notes.
- **[QuizHub](https://github.com/cyborgoat/quizhub)** — A collection of quizzes and study notes in English, Simplified Chinese, and Spanish.
- **[mdmailer](https://github.com/cyborgoat/mdmailer)** — Turn Markdown into branded newsletters and invitations with a CLI or an agent skill.
- **[Nest](https://github.com/cyborgoat/nest)** — Read and edit Markdown knowledge packs in a local vault.
- **[Cubicles](https://github.com/cyborgoat/cubicles)** — A workbench for guiding AI agents from the terminal or web.
- **[Curated RSS Feeds](https://github.com/cyborgoat/curated-rss-feeds)** — Browse public RSS, Atom, and RDF feeds by subject and language.
- **[Swarm](https://github.com/cyborgoat/swarm)** — Guide a browser from the command line, search the web, and analyze sources with a language model.
- **[AOD-DC-Net: End-to-end Image Dehazing](https://github.com/cyborgoat/AOD-DC-Net)** — Remove haze from images with a lightweight convolutional network and a dark channel prior.
- **[Omnichat](https://github.com/cyborgoat/omnichat)** — Chat with models from multiple providers in a browser or desktop app.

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
- **Styling & UI:** Tailwind CSS v4, Radix UI / shadcn UI, Newsreader and Geist fonts, `next-themes`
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

Use **Node.js 26** and **pnpm 12.28.0** from the repository root.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm lint` to check the code and `pnpm build` to generate the static export in `out/`.

### Deployment

Pushes to `main` automatically build and deploy the site to Cloudflare Pages via GitHub Actions. To publish manually with Wrangler, run `pnpm pages:deploy` with Cloudflare credentials. This command builds and publishes the production site.

---

## License

Licensed under the [Apache License 2.0](LICENSE).
