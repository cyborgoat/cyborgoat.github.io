export interface PostMetadata {
  title?: string;
  date?: string;
  author?: string;
  authorImage?: string;
  description?: string;
  tags?: string[];
  excerpt?: string;
  video?: string;
  cover?: string;
  thumbnail?: string;
  slug: string;
  [key: string]: unknown;
}

export interface Post {
  metadata: PostMetadata;
  content: string;
}
