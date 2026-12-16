import type {Metadata} from "next";
import {profile, role, rssPath, siteUrl, socialImage} from "@/data/site";
import {postAuthor, postImage} from "@/lib/post-display";
import type {PostMetadata} from "@/types/post";

export function pageMetadata(path: string, title: string, description?: string, post?: PostMetadata): Metadata {
    const url = new URL(path, siteUrl);
    const images = [new URL((post && postImage(post)) || socialImage, siteUrl)];
    const author = postAuthor(post);
    const date = post?.date ? new Date(post.date) : null;
    const social = {
        title: path === "/" ? `${profile.name} · ${role}` : title,
        description,
        images,
    };
    return {
        title,
        description,
        authors: [{name: author}],
        alternates: {canonical: url, types: {"application/rss+xml": rssPath}},
        openGraph: {
            ...social, url, siteName: profile.name, locale: "en_US",
            ...(post ? {
                type: "article",
                authors: [author],
                publishedTime: date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined,
            } : {type: "website"}),
        },
        twitter: {...social, card: "summary_large_image", creator: "@cyborgoat"},
    };
}
