import {weeklyFrontierUrl} from "@/data/site";

export interface CatalogProject {
    title: string;
    excerpt: string;
    link: string;
    tags: string[];
    featuredExcerpt?: string;
    logo?: {
        url: string;
        darkUrl?: string;
        cropWordmark?: boolean;
    };
}

export const projects: CatalogProject[] = [
    {
        title: "Arbor",
        excerpt: "A local-first desktop workspace for self-directed learners. Start from a question, map prerequisite concepts on a graph, attach notes and files, and track mastery with offline assessments. Optional OpenAI-compatible AI helps seed questions and assess answers; built with Tauri v2, React, and SQLite.",
        link: "https://github.com/cyborgoat/arbor",
        tags: ["Tauri v2", "React", "Learning", "Local-first"],
        featuredExcerpt: "Map questions into a local learning graph with notes, attachments, and mastery tracking.",
        logo: {
            url: "https://raw.githubusercontent.com/cyborgoat/arbor/main/apps/desktop/src-tauri/icons/128x128.png",
        },
    },
    {
        title: "Skills Enhanced",
        excerpt: "A library of Agent Skills for Claude Code, Codex, and compatible coding agents—covering PowerPoint decks, Altair data visualization, README writing, and product docs. Install individual skills from GitHub with the Skills CLI.",
        link: "https://github.com/cyborgoat/skills-enhanced",
        tags: ["Agent Skills", "CLI", "Python", "Docs"],
        featuredExcerpt: "Installable agent skills for decks, charts, READMEs, and product documentation.",
    },
    {
        title: "Weekly Frontier",
        excerpt: "A weekly reading companion covering AI, technology, politics, finance, science, and business. Collects publisher feeds daily into concise, source-linked briefings, with topic browsing and Atom/RSS subscriptions.",
        link: weeklyFrontierUrl,
        tags: ["News", "Automation", "RSS", "Markdown"],
        featuredExcerpt: "Source-linked weekly briefings on AI, technology, and more, with RSS and Atom feeds.",
        logo: {
            url: "https://raw.githubusercontent.com/cyborgoat/weekly-frontier/main/assets/brand/weekly-frontier-logo.png",
            darkUrl: "https://raw.githubusercontent.com/cyborgoat/weekly-frontier/main/assets/brand/weekly-frontier-logo-dark.png",
            cropWordmark: true,
        },
    },
    {
        title: "Team Orbit",
        excerpt: "A self-hosted collaboration backend for small teams (~100 members): accounts and roles, announcements, events, Markdown news and blog posts, a discussion forum, image uploads, and live Socket.io notifications. NestJS + Prisma/SQLite API, React console, and a typed TypeScript client.",
        link: "https://github.com/cyborgoat/teamorbit",
        tags: ["NestJS", "Prisma", "Socket.io", "React"],
    },
    {
        title: "NTOPIA",
        excerpt: "A cross-platform desktop team hub that connects to Team Orbit for announcements, events, news, and discussions, plus offline local tools for todos, Markdown notes, and branded email composition. Built with Tauri v2, React, and TanStack Router/Query.",
        link: "https://github.com/cyborgoat/ntopia",
        tags: ["Tauri v2", "React", "Team Hub", "Desktop"],
        logo: {
            url: "https://raw.githubusercontent.com/cyborgoat/ntopia/main/assets/app-icon.png",
        },
    },
    {
        title: "Quizzy",
        excerpt: "A Tauri v2 desktop quiz app for organizing and tracking learning through local JSON-based quizzes, with study goal tracking, attempt history, a mistake log, and integrated markdown notes — fully private, local-only data.",
        link: "https://github.com/cyborgoat/quizzy",
        tags: ["Tauri v2", "React", "Local-first"],
        featuredExcerpt: "A private desktop quiz app with study goals, attempt history, and a mistake log.",
        logo: {
            url: "https://raw.githubusercontent.com/cyborgoat/quizzy/main/src-tauri/icons/128x128.png",
        },
    },
    {
        title: "QuizHub",
        excerpt: "Curated quizzes and knowledge notes for Quizzy, organized by language, domain, and category, with English, Simplified Chinese, and Spanish editions. Publishes Atom feeds and JSON manifests so clients can sync topic-focused content.",
        link: "https://github.com/cyborgoat/quizhub",
        tags: ["Quizzes", "Content", "Atom", "TypeScript"],
    },
    {
        title: "mdmailer",
        excerpt: "A Node.js CLI that turns a Markdown file into a branded HTML email, an EML file, and a PNG card with QR codes. Supports multiple email types and themes, English/Chinese labels, and batch generation.",
        link: "https://github.com/cyborgoat/mdmailer",
        tags: ["TypeScript", "CLI", "Puppeteer", "Markdown"],
    },
    {
        title: "Nest",
        excerpt: "A local-first desktop knowledge workspace for reading, editing, and searching Markdown knowledge packs via retrieval-augmented chat with OpenAI-compatible LLMs. Built with Tauri v2 + React, a NestJS Hub API, and FastEmbed + SQLite FTS for offline retrieval.",
        link: "https://github.com/cyborgoat/nest",
        tags: ["Tauri v2", "React", "NestJS", "RAG"],
        logo: {
            url: "https://raw.githubusercontent.com/cyborgoat/nest/main/apps/desktop/src-tauri/icons/128x128.png",
        },
    },
    {
        title: "Finch",
        excerpt: "A privacy-focused voice transcription app that runs locally using Qwen3-ASR-1.7B, with optional LLM post-processing. FastAPI backend, TanStack Start frontend, speaker diarization, and persistent voiceprint profiles.",
        link: "https://github.com/cyborgoat/finch",
        tags: ["FastAPI", "ASR", "TanStack Start"],
    },
    {
        title: "Cubicles",
        excerpt: "A Python agent workbench for human-guided AI collaboration, with persistent sessions, inspectable workflows, explicit tool approvals, and both CLI and web interfaces. Supports Ollama and OpenAI-compatible providers.",
        link: "https://github.com/cyborgoat/cubicles",
        tags: ["Python", "Agents", "CLI"],
    },
    {
        title: "Curated RSS Feeds",
        excerpt: "A browsable catalog of public RSS, Atom, and RDF feeds by subject, with language labels and OPML downloads for full or category imports into feed readers.",
        link: "https://github.com/cyborgoat/curated-rss-feeds",
        tags: ["RSS", "OPML", "Catalog"],
    },
    {
        title: "Swarm",
        excerpt: "A comprehensive CLI-based agent for web browsing, automation, and deep research with LLM integration.",
        link: "https://github.com/cyborgoat/swarm",
        tags: ["Python", "CLI", "LLM"],
    },
    {
        title: "AOD-DC-Net: End-to-end Image Dehazing",
        excerpt: "An end-to-end image dehazing system with a light-weighted CNN and dark channel prior. Course project (instructor: Joseph Konan) with Jingsi Chen, Junxiao Guo, Shuhao Ren, and Luo Yu.",
        link: "https://github.com/cyborgoat/AOD-DC-Net",
        tags: ["CNN", "Image Processing"],
    },
    {
        title: "Omnichat",
        excerpt: "A modern chat application for interacting with multiple AI models from different providers.",
        link: "https://github.com/cyborgoat/omnichat",
        tags: ["Chat", "AI", "Multi-provider"],
    },
];

export const selectedProjects = projects.flatMap(({featuredExcerpt, ...project}) =>
    featuredExcerpt ? [{...project, excerpt: featuredExcerpt}] : [],
);
