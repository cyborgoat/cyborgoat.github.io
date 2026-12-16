import type {Root, Nodes, Element} from "hast";
import Image from "next/image";
import ReactMarkdown, {Components} from "react-markdown";
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import 'katex/dist/katex.min.css';
import MarkdownCodeBlock from "@/components/markdown/MarkdownCodeBlock";
import MarkdownMedia from "@/components/markdown/MarkdownMedia";
import MermaidDiagram from "@/components/markdown/MermaidDiagram";

function nodeText(node: Nodes): string {
    if (node.type === "text") return node.value;
    return "children" in node ? node.children.map(nodeText).join("") : "";
}

// Assign fragments in document order, independently of React render order.
function articleHeadings() {
    return (tree: Root) => {
        const headings: Element[] = [];
        function collect(node: Nodes) {
            if (node.type === "element" && /^h[1-6]$/.test(node.tagName)) headings.push(node);
            else if ("children" in node) node.children.forEach(collect);
        }
        collect(tree);
        const bases = headings.map(heading => nodeText(heading)
            .toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-").replace(/-+/g, "-") || "section");
        const reserved = new Set(bases);
        const used = new Set<string>();
        headings.forEach((heading, index) => {
            if (heading.tagName === "h1") heading.tagName = "h2";
            const base = bases[index];
            let id = base;
            let suffix = 2;
            while (used.has(id) || (id !== base && reserved.has(id))) id = `${base}-${suffix++}`;
            used.add(id);
            heading.properties.id = id;
        });
    };
}

export default function MarkdownRender({content}: {content: string}) {
    const components: Components = {
        pre({node, children}) {
            const code = node?.children[0];
            if (code?.type === "element" && code.tagName === "code") {
                const className = String(code.properties.className || "");
                if (className === "language-mermaid") return <MermaidDiagram content={nodeText(code)}/>;
                return <MarkdownCodeBlock className={className}>{nodeText(code)}</MarkdownCodeBlock>;
            }
            return <pre>{children}</pre>;
        },
        code({children}) {
            return <code className="rounded bg-muted px-1 py-0.5 font-mono text-[.88em]">{children}</code>;
        },
        a({href, children}) {
            const isExternal = href && (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//'));
            return (
                <a
                    href={href}
                    className="text-brand underline underline-offset-4 decoration-brand/40 hover:decoration-brand transition-colors"
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                >
                    {children}
                </a>
            );
        },
        img({src, alt, width, height, style, className}) {
            const srcString = typeof src === 'string' ? src : "";
            const numWidth = typeof width === 'number' ? width : typeof width === 'string' ? parseInt(width, 10) : NaN;
            const numHeight = typeof height === 'number' ? height : typeof height === 'string' ? parseInt(height, 10) : NaN;
            if (numWidth <= 64 || numHeight <= 64) {
                return (
                    <Image
                        src={srcString}
                        alt={alt || ""}
                        width={numWidth || numHeight}
                        height={numHeight || numWidth}
                        style={{width: width ? undefined : "auto", height: height ? undefined : "auto", ...style}}
                        className={className || "inline-block align-text-bottom mr-1.5 rounded-[3px]"}
                    />
                );
            }
            return (
                <figure className="my-8">
                    <MarkdownMedia src={srcString} alt={alt || ""}/>
                    {alt && (
                        <figcaption className="text-center text-sm text-muted-foreground mt-2 italic">
                            {alt}
                        </figcaption>
                    )}
                </figure>
            );
        },
        table({children}) {
            return (
                <div className="overflow-x-auto my-6 rounded-md border border-border">
                    <table className="min-w-full text-sm text-foreground">{children}</table>
                </div>
            );
        },
        thead({children}) {
            return <thead className="bg-muted text-foreground">{children}</thead>;
        },
        tbody({children}) {
            return <tbody className="divide-y divide-border text-foreground">{children}</tbody>;
        },
        th({children}) {
            return <th
                className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">{children}</th>;
        },
        td({children}) {
            return <td className="min-w-32 max-w-[32rem] px-4 py-3 text-sm text-foreground">{children}</td>;
        },
        p({node, children}) {
            if (node?.children.some(child => child.type === "element" && child.tagName === "img")) {
                return <div className="my-5">{children}</div>;
            }
            return <p>{children}</p>;
        },
        blockquote({children}) {
            return <blockquote className="my-7 border-l-2 border-brand pl-5 text-muted-foreground">{children}</blockquote>;
        },
    };

    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeKatex, rehypeRaw, articleHeadings]}
            components={components}
        >
            {content}
        </ReactMarkdown>
    );
}
