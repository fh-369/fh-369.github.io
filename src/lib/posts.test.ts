import { describe, expect, it } from 'vitest';
import { getPublishedPosts, getRelatedPosts, type BlogPost } from './posts';

const post = (overrides: Partial<BlogPost>): BlogPost => ({
  id: 'default',
  title: '默认文章',
  description: '默认摘要',
  publishedAt: new Date('2026-01-01T00:00:00+08:00'),
  category: '技术学习',
  tags: [],
  draft: false,
  ...overrides,
});

describe('getPublishedPosts', () => {
  it('排除草稿并按发布日期倒序排列', () => {
    const posts = [
      post({ id: 'older', publishedAt: new Date('2026-01-02') }),
      post({ id: 'draft', draft: true, publishedAt: new Date('2026-01-04') }),
      post({ id: 'newer', publishedAt: new Date('2026-01-03') }),
    ];

    expect(getPublishedPosts(posts).map(({ id }) => id)).toEqual(['newer', 'older']);
  });
});

describe('getRelatedPosts', () => {
  it('优先返回同分类且标签重合的文章', () => {
    const current = post({ id: 'current', tags: ['Astro', '部署'] });
    const posts = [
      current,
      post({ id: 'same-category', category: '技术学习', tags: ['CSS'] }),
      post({ id: 'same-tag', category: '生活随笔', tags: ['Astro'] }),
      post({ id: 'best', category: '技术学习', tags: ['Astro'] }),
    ];

    expect(getRelatedPosts(current, posts, 3).map(({ id }) => id)).toEqual([
      'best',
      'same-category',
      'same-tag',
    ]);
  });
});
