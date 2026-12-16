import {ArrowUpRight} from "lucide-react";
import ProjectLogo from "@/components/layout/ProjectLogo";
import type {CatalogProject} from "@/data/projects";

interface ProjectGridProps {
    projects: CatalogProject[];
    compact?: boolean;
}

export default function ProjectGrid({projects, compact = false}: ProjectGridProps) {
    return (
        <ul className="divide-y divide-rule">
            {projects.map(({title, excerpt, link, tags, logo}) => (
                <li key={link}>
                    <a href={link} target="_blank" rel="noopener noreferrer"
                       className={`group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 gap-y-1.5 ${compact
                           ? "py-5" : "py-7 md:grid-cols-[2.5rem_minmax(10rem,1fr)_2.5fr_6.5rem] md:items-start md:gap-x-5"}`}>
                        <div className={compact ? "row-span-2 self-start" : "max-md:flex max-md:items-center"}>
                            {logo && <ProjectLogo logo={logo}/>}
                        </div>
                        <h3 className={`font-semibold tracking-tight group-hover:text-brand ${compact ? "text-lg" : "text-xl md:pt-1"}`}>{title}</h3>
                        <div className={compact ? "col-span-2 col-start-2 row-start-2" : "col-span-full mt-2 md:col-span-1 md:mt-1"}>
                            <p className={`leading-relaxed text-muted-foreground ${compact ? "text-[.9375rem]" : ""}`}>{excerpt}</p>
                            {!compact && <p className="meta-text mt-3">{tags.join(" · ")}</p>}
                        </div>
                        <span className={`row-start-1 inline-flex items-center justify-end gap-1 text-sm font-medium text-brand ${compact
                            ? "col-start-3" : "col-start-3 md:col-start-4 md:pt-1.5"}`}>
                            <span className={compact ? "sr-only" : ""}>{new URL(link).hostname === "github.com" ? "GitHub" : "Website"}</span>
                            <ArrowUpRight aria-hidden="true" className="size-[1.125rem]"/>
                            <span className="sr-only"> (opens in a new tab)</span>
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
}
