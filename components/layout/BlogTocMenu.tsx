"use client";

import {useEffect, useRef, useState} from "react";
import {ChevronDown} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/components/ui/collapsible";
import {cn} from "@/lib/utils";

export default function BlogTocMenu() {
    const [activeId, setActiveId] = useState("");
    const [items, setItems] = useState<HTMLElement[]>([]);
    const navigation = useRef<HTMLElement>(null);
    const progress = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const body = document.getElementById("post-content");
        const bar = progress.current;
        if (!body || !bar) return;

        // Headings are static. Media and diagrams can move them after hydration.
        const headings = Array.from(body.querySelectorAll<HTMLElement>("h2[id], h3[id], h4[id]"));
        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        let frame = 0;
        const update = () => {
            const {top, height} = body.getBoundingClientRect();
            const distance = height - (window.innerHeight - offset);
            bar.hidden = distance <= 0;
            const fraction = distance > 0 ? Math.min(1, Math.max(0, (offset - top) / distance)) : 0;
            bar.style.transform = `scaleX(${fraction})`;
            const active = headings.findLast(heading => heading.getBoundingClientRect().top <= offset + 8);
            setActiveId(active?.id ?? "");
        };
        function schedule() {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        }
        const initialFrame = requestAnimationFrame(() => {
            setItems(headings);
            update();
        });
        const observer = new ResizeObserver(schedule);
        observer.observe(body);
        observer.observe(document.body);
        window.addEventListener("resize", schedule);
        window.addEventListener("scroll", schedule, {passive: true});
        return () => {
            cancelAnimationFrame(initialFrame);
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener("resize", schedule);
            window.removeEventListener("scroll", schedule);
        };
    }, []);

    useEffect(() => {
        const nav = navigation.current;
        const active = nav?.querySelector<HTMLElement>('[aria-current="location"]');
        if (!nav || !active) return;
        const row = active.getBoundingClientRect();
        const bounds = nav.getBoundingClientRect();
        if (row.top < bounds.top || row.bottom > bounds.bottom) {
            nav.scrollTop += row.top - bounds.top - bounds.height / 2;
        }
    }, [activeId]);

    const links = (
        <ul className="space-y-1">
            {items.map(({id, textContent, tagName}) => (
                <li key={id}>
                    <a href={`#${encodeURIComponent(id)}`} aria-current={activeId === id ? "location" : undefined}
                       className={cn(
                           "block py-1 text-sm text-muted-foreground hover:text-brand aria-[current=location]:font-semibold aria-[current=location]:text-brand max-lg:py-3",
                           tagName === "H3" && "pl-3",
                           tagName === "H4" && "pl-5",
                       )}>
                        {textContent}
                    </a>
                </li>
            ))}
        </ul>
    );

    return (
        <>
            <div ref={progress} hidden aria-hidden="true" className="fixed inset-x-0 top-[calc(4rem+1px)] z-50 h-0.5 origin-left bg-brand"/>
            {items.length > 0 && (
                <>
                    <nav ref={navigation} aria-label="On this page" className="hidden max-h-[calc(100dvh-8rem)] overflow-y-auto border-l border-rule pl-4 pr-2 lg:block">
                        <p className="meta-text mb-3">On this page</p>
                        {links}
                    </nav>
                    <Collapsible className="border-y border-rule lg:hidden">
                        <CollapsibleTrigger asChild>
                            <Button variant="ghost" className="group w-full justify-between px-2">
                                On this page
                                <ChevronDown aria-hidden="true" className="size-4 motion-safe:transition-transform group-data-[state=open]:rotate-180"/>
                            </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <nav aria-label="On this page" className="px-2 pt-1 pb-4">{links}</nav>
                        </CollapsibleContent>
                    </Collapsible>
                </>
            )}
        </>
    );
}
