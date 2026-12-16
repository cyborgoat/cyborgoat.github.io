import type {MetadataRoute} from "next";
import {siteUrl} from "@/data/site";
import {articlePath} from "@/lib/post-display";
import {getAllPosts} from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {url: siteUrl, changeFrequency: "monthly", priority: 1},
        {url: `${siteUrl}/project`, changeFrequency: "weekly", priority: 0.8},
        {url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8},
        ...getAllPosts().map(({metadata}) => ({url: siteUrl + articlePath(metadata)})),
    ];
}
