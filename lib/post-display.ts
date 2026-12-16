import type {PostMetadata} from "@/types/post";
import {profile} from "@/data/site";

const dateFormatter = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
});

export function formatPostDate(value?: string) {
    const date = value ? new Date(value) : null;
    return date && !Number.isNaN(date.getTime()) ? dateFormatter.format(date) : "";
}

export function articlePath({slug}: Pick<PostMetadata, "slug">) {
    return `/blog/${slug.split("/").map(encodeURIComponent).join("/")}`;
}

export function postExcerpt(post: PostMetadata) {
    return post.excerpt?.trim() || post.description?.trim();
}

export function postImage(post: PostMetadata) {
    return post.cover?.trim() || post.thumbnail?.trim();
}

export function postAuthor(post?: PostMetadata) {
    const author = post?.author?.trim();
    return !author || author === "Cyborgoat" ? profile.name : author;
}
