import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft, Rss} from "lucide-react";
import {profile, rssPath} from "@/data/site";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {getAllPostSlugs, getPostData} from "@/lib/posts";
import {articlePath, formatPostDate, postAuthor, postExcerpt} from "@/lib/post-display";
import {pageMetadata} from "@/lib/metadata";
import MarkdownRender from "@/components/markdown/MarkdownRender";
import MarkdownMedia from "@/components/markdown/MarkdownMedia";
import BlogTocMenu from "@/components/layout/BlogTocMenu";

type ArticleProps = {params: Promise<{slug: string[]}>};

async function readArticle({params}: ArticleProps) {
    const {slug} = await params;
    return getPostData(slug.join("/")) ?? notFound();
}

export async function generateMetadata(props: ArticleProps) {
    const {metadata} = await readArticle(props);
    return pageMetadata(articlePath(metadata), metadata.title || metadata.slug, postExcerpt(metadata), metadata);
}

export default async function BlogDetailPage(props: ArticleProps) {
    const {metadata, content} = await readArticle(props);
    const date = formatPostDate(metadata.date);
    const author = postAuthor(metadata);
    const excerpt = postExcerpt(metadata);
    const cover = metadata.cover?.trim();
    const openingImage = content.trimStart().match(/^(?:!\[[^\]]*\]\(<?|<img\b[^>]*?\bsrc=["'])([^\s"')>]+)/i)?.[1];

    return (
        <article className="site-shell pt-7 pb-16 sm:pt-10">
            <header className="mb-8 border-b border-rule pb-7">
                <Link href="/blog" className="text-link"><ArrowLeft aria-hidden="true"/> All writing</Link>
                <h1 className="headline mt-4 max-w-[32ch] text-[clamp(2.375rem,5vw,3.375rem)]">
                    {metadata.title || metadata.slug}
                </h1>
                {excerpt && <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-muted-foreground">{excerpt}</p>}
                <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
                    <Avatar className="size-8">
                        <AvatarImage src={metadata.authorImage || profile.portrait} alt=""/>
                        <AvatarFallback>{author.slice(0, 1).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span>{author}</span>
                    {date && <time dateTime={metadata.date} className="meta-text border-l border-rule pl-3">{date}</time>}
                </div>
                {!!metadata.tags?.length && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{metadata.tags.join(" · ")}</p>
                )}
            </header>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14">
                <aside className="min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:self-start">
                    <BlogTocMenu key={metadata.slug}/>
                </aside>
                <div className="min-w-0 lg:col-start-1 lg:row-start-1">
                    {cover && cover !== openingImage && (
                        <Image src={cover} alt={metadata.title || "Article cover"} width={1200} height={675}
                               loading="eager" className="mb-9 h-auto w-full border border-rule"/>
                    )}
                    <div id="post-content">
                        {metadata.video && <MarkdownMedia src={metadata.video} alt={metadata.title || "Post video"}/>}
                        <MarkdownRender content={content}/>
                    </div>
                    <div className="mt-12 flex flex-wrap justify-between gap-x-6 border-t border-rule pt-5">
                        <Link href="/blog" className="text-link"><ArrowLeft aria-hidden="true"/> Back to writing</Link>
                        <a href={rssPath} className="text-link">Subscribe via RSS <Rss aria-hidden="true"/></a>
                    </div>
                </div>
            </div>
        </article>
    );
}

export function generateStaticParams() {
    return getAllPostSlugs().map(slug => ({slug: slug.split("/")}));
}
