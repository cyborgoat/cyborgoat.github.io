import {Rss} from "lucide-react";
import {getAllPosts} from "@/lib/posts";
import {pageMetadata} from "@/lib/metadata";
import {rssPath} from "@/data/site";
import BlogList from "./BlogList";

const description = "Essays and notes on AI agents, language models, and software engineering.";
export const metadata = pageMetadata("/blog", "Writing", description);

export default function BlogMainPage() {
    const posts = getAllPosts().map(({metadata}) => metadata);

    return (
        <div className="site-shell page-spacing">
            <header className="mb-7 border-b-2 border-foreground pb-8">
                <div className="section-heading">
                    <h1 className="page-title">Writing</h1>
                    <a className="text-link" href={rssPath}>Subscribe via RSS <Rss aria-hidden="true"/></a>
                </div>
                <p className="text-lg leading-relaxed text-muted-foreground">{description}</p>
            </header>
            <BlogList posts={posts}/>
        </div>
    );
}
