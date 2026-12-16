"use client";

import {useRef, useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {Search} from "lucide-react";
import {Button} from "@/components/ui/button";
import {InputGroup, InputGroupAddon, InputGroupInput} from "@/components/ui/input-group";
import {NativeSelect} from "@/components/ui/native-select";
import {articlePath, formatPostDate, postExcerpt, postImage} from "@/lib/post-display";
import type {PostMetadata} from "@/types/post";

const postsPerPage = 6;

export default function BlogList({posts}: {posts: PostMetadata[]}) {
    const searchRef = useRef<HTMLInputElement>(null);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [selectedTag, setSelectedTag] = useState("");
    const tags = [...new Set(posts.flatMap((post) => post.tags ?? []))].sort();
    const query = search.trim().toLowerCase();
    const filtered = posts.filter((post) => {
        if (selectedTag && !post.tags?.includes(selectedTag)) return false;
        return !query || [post.title, post.excerpt, post.description, ...(post.tags ?? [])]
            .some((value) => value?.toLowerCase().includes(query));
    });
    const pageCount = Math.ceil(filtered.length / postsPerPage);
    const visible = filtered.slice((page - 1) * postsPerPage, page * postsPerPage);

    return (
        <section aria-labelledby="blog-archive" className="min-w-0">
            <h2 id="blog-archive" className="sr-only">Archive</h2>
            <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)_auto]">
                <div className="min-w-0">
                    <label htmlFor="article-search" className="mb-1.5 block text-sm font-medium">Search articles</label>
                    <InputGroup>
                        <InputGroupAddon aria-hidden="true"><Search/></InputGroupAddon>
                        <InputGroupInput ref={searchRef} id="article-search" type="search" placeholder="Search titles, summaries, or tags"
                                         value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }}/>
                    </InputGroup>
                </div>
                <div className="min-w-0">
                    <label htmlFor="article-topic" className="mb-1.5 block text-sm font-medium">Topic</label>
                    <NativeSelect id="article-topic" value={selectedTag}
                                  onChange={(event) => { setSelectedTag(event.target.value); setPage(1); }}>
                        <option value="">All topics</option>
                        {tags.map((tag) => <option key={tag}>{tag}</option>)}
                    </NativeSelect>
                </div>
                {(search || selectedTag) && (
                    <Button type="button" variant="ghost" className="h-11 justify-self-start" onClick={() => {
                        setSearch("");
                        setSelectedTag("");
                        setPage(1);
                        searchRef.current?.focus();
                    }}>Clear filters</Button>
                )}
            </div>
            <p className="my-4 text-sm text-muted-foreground" role="status">
                {filtered.length === 0 ? "No articles match your filters." : `${filtered.length} ${filtered.length === 1 ? "article" : "articles"}`}
                {pageCount > 1 && ` · Page ${page} of ${pageCount}`}
            </p>
            <ul className="border-t border-rule">
                {visible.map((post) => {
                    const image = postImage(post);
                    const excerpt = postExcerpt(post);
                    const date = formatPostDate(post.date);
                    return (
                        <li key={post.slug} className="border-b border-rule">
                            <Link href={articlePath(post)}
                                  className="group grid gap-3 py-7 md:grid-cols-[8rem_minmax(0,1fr)_20%] md:gap-6">
                                {date && <time className="meta-text md:pt-1" dateTime={post.date}>{date}</time>}
                                <div className="min-w-0 md:col-start-2">
                                    <h3 className="headline text-[clamp(1.6rem,2.5vw,2rem)] group-hover:text-brand">{post.title || post.slug}</h3>
                                    {excerpt && <p className="mt-2 leading-relaxed text-muted-foreground">{excerpt}</p>}
                                    {!!post.tags?.length && <p className="meta-text mt-3">{post.tags.join(" · ")}</p>}
                                </div>
                                {image && <Image src={image} width={400} height={225} alt=""
                                                 className="h-auto max-h-60 w-full object-contain object-left md:max-h-36 md:object-right"/>}
                            </Link>
                        </li>
                    );
                })}
            </ul>
            {pageCount > 1 && (
                <nav aria-label="Archive pagination" className="mt-6 flex flex-wrap items-center gap-2">
                    <Button variant="outline" onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</Button>
                    {Array.from({length: pageCount}, (_, index) => (
                        <Button key={index} size="icon" variant={page === index + 1 ? "default" : "ghost"}
                                aria-label={`Page ${index + 1}`} aria-current={page === index + 1 ? "page" : undefined}
                                onClick={() => setPage(index + 1)}>{index + 1}</Button>
                    ))}
                    <Button variant="outline" onClick={() => setPage(page + 1)} disabled={page === pageCount}>Next</Button>
                </nav>
            )}
        </section>
    );
}
