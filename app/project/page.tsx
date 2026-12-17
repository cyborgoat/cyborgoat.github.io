import ProjectGrid from "@/components/layout/ProjectGrid";
import {projects} from "@/data/projects";
import {pageMetadata} from "@/lib/metadata";

const description = "I build Beam and Finch at x21labs. My other projects include study tools, AI agents, and experiments in machine learning.";
export const metadata = pageMetadata("/project", "Projects", description);

export default function ProjectMainPage() {
    const ordered = [...projects].sort((a, b) => Number(!!b.featuredExcerpt) - Number(!!a.featuredExcerpt));
    const catalog = ordered.filter((project, index) => ordered.findIndex(p => p.link === project.link) === index);

    return (
        <div className="site-shell page-spacing">
            <header className="mb-4 border-b-2 border-foreground pb-8">
                <h1 className="page-title">Projects</h1>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{description}</p>
            </header>
            <section aria-labelledby="project-index">
                <h2 id="project-index" className="sr-only">Project index</h2>
                <ProjectGrid projects={catalog}/>
            </section>
        </div>
    );
}
