import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.(md|mdx)', base: './src/data/blog' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum(['技术学习', '项目作品', '生活随笔']),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/projects' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string(),
    stack: z.array(z.string()).default([]),
    status: z.enum(['进行中', '已完成', '维护中']),
    featured: z.boolean().default(false),
    demoUrl: z.url().optional(),
    sourceUrl: z.url().optional(),
  }),
});

export const collections = { blog, projects };
