import Link from "next/link";
import Image from "next/image";
import {ArrowRight, ArrowUpRight, Mail} from "lucide-react";
import Hero from "@/components/layout/Hero";
import ProjectGrid from "@/components/layout/ProjectGrid";
import {getAllPosts} from "@/lib/posts";
import {profile, summary} from "@/data/site";
import {selectedProjects} from "@/data/projects";
import {articlePath, formatPostDate, postExcerpt, postImage} from "@/lib/post-display";
import {pageMetadata} from "@/lib/metadata";
import type {PostMetadata} from "@/types/post";

export const metadata = pageMetadata("/", profile.name, summary);

function homeWriting() {
    const posts = getAllPosts().map(({metadata}) => metadata);
    const feature = posts.find(post =>
        /^(ai-agents|llm|anthropic-analysis)\//.test(post.slug) && formatPostDate(post.date)
    ) ?? posts[0];
    return {feature, recent: posts.filter(post => post.slug !== feature?.slug).slice(0, 3)};
}

function FeaturedWriting({post}: {post: PostMetadata}) {
    const image = postImage(post);
    const excerpt = postExcerpt(post);
    const date = formatPostDate(post.date);
    return (
        <section aria-labelledby="feature-title" className="min-w-0 lg:pr-12">
            <div className="section-heading">
                <h2 id="feature-title" className="section-title">Featured writing</h2>
                {date && <time className="meta-text" dateTime={post.date}>{date}</time>}
            </div>
            <Link href={articlePath(post)} className="group block pt-3" aria-labelledby="feature-headline">
                <h3 id="feature-headline" className="headline text-[clamp(2rem,3vw,2.625rem)] group-hover:text-brand">
                    {post.title || post.slug}
                </h3>
                {image && <Image src={image} alt="" loading="eager" width={800} height={450}
                                 className="mt-5 h-auto w-full border border-rule object-contain"/>}
                {excerpt && <p className="mt-5 leading-relaxed text-muted-foreground">{excerpt}</p>}
                <span className="text-link mt-1 group-hover:underline">Read essay <ArrowRight aria-hidden="true"/></span>
            </Link>
        </section>
    );
}

export default function HomePage() {
    const {feature, recent} = homeWriting();
    const [cmu, drexel] = profile.education;

    return (
        <div className="site-shell pb-16">
            <Hero/>
            <div className={`grid gap-y-9 border-t-2 border-foreground py-9 lg:py-11 ${feature ? "lg:grid-cols-[3fr_2fr]" : ""}`}>
                {feature && <FeaturedWriting post={feature}/>}
                <section id="projects" className={feature ? "border-t border-rule pt-9 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10" : ""}>
                    <h2 id="featured" className="section-title mb-1">Selected projects</h2>
                    <ProjectGrid projects={selectedProjects} compact/>
                    <Link href="/project" className="text-link mt-2">All projects <ArrowRight aria-hidden="true"/></Link>
                </section>
            </div>
            {recent.length > 0 && (
                <section id="writing" className="border-t border-foreground py-9 lg:py-11">
                    <div className="section-heading">
                        <h2 className="section-title">Recent writing</h2>
                        <Link className="text-link" href="/blog">All writing <ArrowRight aria-hidden="true"/></Link>
                    </div>
                    <ul className="divide-y divide-rule">
                        {recent.map(post => {
                            const date = formatPostDate(post.date);
                            return (
                                <li key={post.slug}>
                                    <Link href={articlePath(post)} className="group grid grid-cols-[1fr_auto] items-center gap-2 py-5 sm:grid-cols-[9rem_1fr_auto]">
                                        {date && <time className="meta-text" dateTime={post.date}>{date}</time>}
                                        <span className="headline col-start-1 text-2xl group-hover:text-brand sm:col-start-2 md:text-[1.75rem]">{post.title || post.slug}</span>
                                        <ArrowRight aria-hidden="true" className="size-5 text-muted-foreground group-hover:text-brand"/>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            )}
            <section id="about" className="grid gap-4 border-t border-foreground py-9 md:grid-cols-[1fr_3fr] lg:py-11" aria-labelledby="about-title">
                <h2 id="about-title" className="section-title">About</h2>
                <div className="max-w-[66ch] space-y-4 text-[1.0625rem] leading-[1.7]">
                    <p id="skills">
                        I love taking a complicated system apart until I can explain how it works.
                        Sometimes a single question exposes a gap in what I thought I understood.
                        I try to bring that same curiosity to the way I lead my team.
                    </p>
                    <p id="background">
                        I studied physics at {drexel.displayName} and earned my master’s degree in electrical
                        and computer engineering at {cmu.displayName}. At CMU, I took courses in natural language
                        processing, machine learning, and deep learning alongside software engineering,
                        computer networks, computer systems, and distributed systems.
                    </p>
                    <p>
                        Research taught me to ask better questions. Building software lets me explore them.
                        Here’s one I keep coming back to. What would you investigate if a day’s work took ten minutes?
                    </p>
                    <p>
                        Imagine reviewing a dozen interviews. If I can jump straight to the moments when people
                        hesitated, I have time to look for a pattern and listen again to see if my hunch holds up.
                        That’s what human agency means to me. A good tool gives me more room to think and a way
                        to check my own conclusions.
                    </p>
                    <p>Away from my desk, I like to ride my bike, make music, and play golf.</p>
                </div>
            </section>
            <section id="contact" className="grid items-baseline gap-2 border-t border-foreground pt-9 md:grid-cols-[1fr_3fr] md:gap-4 lg:pt-11" aria-labelledby="contact-title">
                <h2 id="contact-title" className="section-title">Contact me</h2>
                <div className="flex flex-wrap items-center gap-x-4">
                    <a className="text-link text-lg" href={`mailto:${profile.email}`}>
                        <Mail aria-hidden="true"/> {profile.email}
                    </a>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                        or via
                        <a className="text-link text-lg" href={profile.linkedin}>
                            LinkedIn <ArrowUpRight aria-hidden="true"/>
                        </a>
                    </span>
                </div>
            </section>
        </div>
    );
}
