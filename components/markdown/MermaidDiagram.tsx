"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

interface MermaidDiagramProps {
    content: string;
}

// Palette matched to the site theme tokens in app/globals.css
const MERMAID_PALETTE = {
    light: {
        bg: "#faf9f6",
        surface: "#f2f0eb",
        border: "#b74418",
        line: "#686762",
        text: "#191918",
    },
    dark: {
        bg: "#151514",
        surface: "#20201e",
        border: "#f48755",
        line: "#a6a49e",
        text: "#f0efea",
    },
} as const;

export default function MermaidDiagram({ content }: MermaidDiagramProps) {
    const [svg, setSvg] = useState<string>("");
    const container = useRef<HTMLDivElement>(null);
    const [renderError, setRenderError] = useState(false);
    const { resolvedTheme } = useTheme();
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);
    const isDark = mounted && resolvedTheme === "dark";

    const diagramId = useMemo(() => {
        // Stable id derived from content avoids random values and keeps render deterministic.
        let hash = 0;
        for (let i = 0; i < content.length; i += 1) {
            hash = (hash << 5) - hash + content.charCodeAt(i);
            hash |= 0;
        }
        return `mermaid-${Math.abs(hash)}`;
    }, [content]);

    useEffect(() => {
        let isCancelled = false;

        const renderDiagram = async (): Promise<void> => {
            if (!content.trim()) {
                setSvg("");
                setRenderError(false);
                return;
            }

            try {
                const mermaid = (await import("mermaid")).default;
                const p = isDark ? MERMAID_PALETTE.dark : MERMAID_PALETTE.light;

                mermaid.initialize({
                    startOnLoad: false,
                    theme: "base",
                    htmlLabels: false,
                    securityLevel: "loose",
                    fontFamily:
                        "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
                    themeVariables: {
                        background: p.bg,
                        primaryColor: p.surface,
                        primaryTextColor: p.text,
                        primaryBorderColor: p.border,
                        secondaryColor: p.surface,
                        tertiaryColor: p.bg,
                        mainBkg: p.surface,
                        secondBkg: p.bg,
                        lineColor: p.line,
                        textColor: p.text,
                        nodeBorder: p.border,
                        clusterBkg: p.bg,
                        clusterBorder: p.line,
                        titleColor: p.text,
                        edgeLabelBackground: p.bg,
                        labelBoxBkgColor: p.surface,
                        labelBoxBorderColor: p.border,
                        actorBkg: p.surface,
                        actorBorder: p.border,
                        actorTextColor: p.text,
                        signalColor: p.line,
                        signalTextColor: p.text,
                        noteBkgColor: p.surface,
                        noteBorderColor: p.line,
                        noteTextColor: p.text,
                    },
                    flowchart: {
                        useMaxWidth: true,
                        nodeSpacing: 14,
                        padding: 8,
                    },
                    sequence: {
                        useMaxWidth: true,
                        mirrorActors: true,
                    },
                    gitGraph: {
                        useMaxWidth: true,
                    },
                });

                const { svg: renderedSvg } = await mermaid.render(
                    `${diagramId}-${isDark ? "d" : "l"}`,
                    content,
                );

                if (!isCancelled) {
                    setSvg(renderedSvg);
                    setRenderError(false);
                }
            } catch (error) {
                console.error("Error rendering Mermaid diagram:", error);
                if (!isCancelled) {
                    setSvg("");
                    setRenderError(true);
                }
            }
        };

        void renderDiagram();

        return () => {
            isCancelled = true;
        };
    }, [content, diagramId, isDark]);

    // Mermaid can measure before the final node transforms are applied.
    // Fit the rendered drawing and keep wide diagrams readable by scrolling.
    useLayoutEffect(() => {
        const drawing = container.current?.querySelector("svg");
        if (!drawing) return;
        const {x, y, width, height} = drawing.getBBox();
        if (!width || !height) return;
        drawing.setAttribute("viewBox", `${x - 8} ${y - 8} ${width + 16} ${height + 16}`);
        drawing.style.maxWidth = `${width + 16}px`;
        drawing.style.minWidth = `${(width + 16) * .75}px`;
    }, [svg]);

    return (
        <div className="flex justify-center my-6 w-full">
            {svg ? (
                <div
                    ref={container}
                    className="w-full overflow-x-auto [&>svg]:mx-auto"
                    dangerouslySetInnerHTML={{ __html: svg }}
                />
            ) : (
                <div className="w-full overflow-x-auto">
                    <pre className="w-full overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-4 text-xs">
                        <code>{renderError ? "Failed to render Mermaid diagram." : content}</code>
                    </pre>
                </div>
            )}
        </div>
    );
}
