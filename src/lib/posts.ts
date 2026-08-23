export type BlogCategory = '技术学习' | '项目作品' | '生活随笔';

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  publishedAt: Date;
  updatedAt?: Date;
  category: BlogCategory;
  tags: string[];
  cover?: string;
  draft: boolean;
  featured?: boolean;
}

export function getPublishedPosts(posts: BlogPost[]): BlogPost[] {
  return posts
    .filter((post) => !post.draft)
    .toSorted((left, right) => right.publishedAt.getTime() - left.publishedAt.getTime());
}

export function getRelatedPosts(
  current: BlogPost,
  posts: BlogPost[],
  limit = 3,
): BlogPost[] {
  return posts
    .filter((post) => post.id !== current.id && !post.draft)
    .map((post) => ({
      post,
      score:
        Number(post.category === current.category) * 3 +
        post.tags.filter((tag) => current.tags.includes(tag)).length * 2,
    }))
    .filter(({ score }) => score > 0)
    .toSorted(
      (left, right) =>
        right.score - left.score ||
        right.post.publishedAt.getTime() - left.post.publishedAt.getTime(),
    )
    .slice(0, limit)
    .map(({ post }) => post);
}
