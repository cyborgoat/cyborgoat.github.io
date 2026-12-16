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
        title: "Beam",
        excerpt: "Press a shortcut to open apps, find files and folders, or launch a terminal on macOS and Windows. Quicklinks let you search favorite sites by name, and plugins add new commands.",
        link: "https://beam.x21labs.com/",
        tags: ["Tauri", "Rust", "React", "TypeScript"],
        featuredExcerpt: "A keyboard-first launcher for apps, files, and folders on macOS and Windows.",
        logo: {url: "/images/projects/beam.png"},
    },
    {
        title: "Finch",
        excerpt: "Record microphone and system audio or import a file. Finch stores recordings and separates speakers locally. Transcribe audio and generate notes from custom templates using your chosen APIs or a local Ollama setup.",
        link: "https://github.com/cyborgoat/finch",
        tags: ["Tauri", "Rust", "React", "Ollama"],
        featuredExcerpt: "Record conversations, identify speakers, and turn transcripts into Markdown notes.",
        logo: {url: "/images/projects/finch.png"},
    },
    {
        title: "Arbor",
        excerpt: "Start with a question and map the concepts behind it. Keep notes and files on your device, track mastery, and optionally use AI to suggest prerequisites and assess your answers.",
        link: "https://github.com/cyborgoat/arbor",
        tags: ["Tauri", "React", "SQLite"],
        featuredExcerpt: "Map what you need to learn, connect concepts, and track your understanding.",
        logo: {
            url: "/images/projects/arbor.png",
        },
    },
    {
        title: "Weekly Frontier",
        excerpt: "Follow AI, technology, politics, finance, science, and business through weekly briefings. Browse by topic, open the original reporting, or subscribe via RSS or Atom.",
        link: weeklyFrontierUrl,
        tags: ["Python", "Next.js", "RSS", "Atom"],
        featuredExcerpt: "Weekly briefings on AI and other fields, with links to the original reporting.",
        logo: {
            url: "/images/projects/weekly-frontier-logo.png",
            darkUrl: "/images/projects/weekly-frontier-logo-dark.png",
            cropWordmark: true,
        },
    },
    {
        title: "Skills Enhanced",
        excerpt: "Install individual skills for Claude Code, Codex, and compatible agents to build editable PowerPoint decks, plot data with Altair, or write READMEs and product documentation.",
        link: "https://github.com/cyborgoat/skills-enhanced",
        tags: ["Agent Skills", "Node.js", "Python"],
    },
    {
        title: "Team Orbit",
        excerpt: "A self-hosted backend for small teams to share news, organize events, and discuss ideas. Includes a management console, live notifications, and a typed client.",
        link: "https://github.com/cyborgoat/teamorbit",
        tags: ["NestJS", "Prisma", "SQLite", "Socket.io"],
    },
    {
        title: "NTOPIA",
        excerpt: "Follow Team Orbit announcements and discussions from the desktop. Manage tasks, write Markdown notes, and compose branded emails offline.",
        link: "https://github.com/cyborgoat/ntopia",
        tags: ["Tauri", "React", "TanStack Query"],
        logo: {
            url: "/images/projects/ntopia.png",
        },
    },
    {
        title: "Quizzy",
        excerpt: "Practice quizzes from a local folder, set study goals, and review mistakes alongside Markdown notes. Optionally download quizzes and notes from a QuizHub catalog.",
        link: "https://github.com/cyborgoat/quizzy",
        tags: ["Tauri", "React", "JSON"],
        logo: {
            url: "/images/projects/quizzy.png",
        },
    },
    {
        title: "QuizHub",
        excerpt: "A collection of quizzes and study notes in English, Simplified Chinese, and Spanish. Publish topic feeds and JSON manifests for Quizzy.",
        link: "https://github.com/cyborgoat/quizhub",
        tags: ["TypeScript", "Atom", "JSON"],
    },
    {
        title: "mdmailer",
        excerpt: "Turn Markdown into branded newsletters and invitations with a CLI or an agent skill. Preview the result and export HTML, an EML draft, or a PNG card with QR codes.",
        link: "https://github.com/cyborgoat/mdmailer",
        tags: ["Node.js", "TypeScript", "Puppeteer"],
    },
    {
        title: "Nest",
        excerpt: "Read and edit Markdown knowledge packs in a local vault. Search offline with full-text and vector retrieval, or ask questions using an OpenAI-compatible model.",
        link: "https://github.com/cyborgoat/nest",
        tags: ["Tauri", "React", "FastEmbed", "SQLite"],
        logo: {
            url: "/images/projects/nest.png",
        },
    },
    {
        title: "Cubicles",
        excerpt: "A workbench for guiding AI agents from the terminal or web. Inspect session history, review each tool call, and redirect a task as it runs.",
        link: "https://github.com/cyborgoat/cubicles",
        tags: ["Python", "Ollama", "CLI"],
    },
    {
        title: "Curated RSS Feeds",
        excerpt: "Browse public RSS, Atom, and RDF feeds by subject and language. Import a single category or the entire collection into a feed reader.",
        link: "https://github.com/cyborgoat/curated-rss-feeds",
        tags: ["RSS", "Atom", "OPML"],
    },
    {
        title: "Swarm",
        excerpt: "Guide a browser from the command line, search the web, and analyze sources with a language model. An MCP server makes the browsing tools available to other agents.",
        link: "https://github.com/cyborgoat/swarm",
        tags: ["Python", "CLI", "MCP"],
    },
    {
        title: "AOD-DC-Net: End-to-end Image Dehazing",
        excerpt: "Remove haze from images with a lightweight convolutional network and a dark channel prior. A course project with Jingsi Chen, Shuhao Ren, and Luo Yu, taught by Joseph Konan.",
        link: "https://github.com/cyborgoat/AOD-DC-Net",
        tags: ["CNN", "Image processing"],
    },
    {
        title: "Omnichat",
        excerpt: "Chat with models from multiple providers in a browser or desktop app. Connect custom endpoints, including Ollama and vLLM, and stream responses as they arrive.",
        link: "https://github.com/cyborgoat/omnichat",
        tags: ["Ollama", "vLLM", "OpenAI API"],
    },
];

export const selectedProjects = projects.flatMap(({featuredExcerpt, ...project}) =>
    featuredExcerpt ? [{...project, excerpt: featuredExcerpt}] : [],
);
