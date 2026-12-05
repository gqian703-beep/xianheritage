
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 文章集合：统一管理网站发布的所有文章
const articles = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
  }),

  // 每篇文章必须遵循的数据结构
  schema: z.object({
    // 文章标题
    title: z.string(),

    // SEO Meta Description
    description: z.string(),

    // 发布时间
    pubDate: z.coerce.date(),

    // 更新日期，可选
    updatedDate: z.coerce.date().optional(),

    // 文章分类名称
    category: z.string(),

    // 分类 URL，例如 terracotta-army
    categorySlug: z.string(),

    // 文章 URL 名称
    slug: z.string(),

    // SEO Focus Keyword
    focusKeyword: z.string(),

    // SEO Title，可选
    seoTitle: z.string().optional(),

    // 文章封面图片，可选
    image: z.string().optional(),

    // 关联的核心页面，可选
    relatedPillar: z.string().optional(),

    // Canonical URL，可选
    canonicalURL: z.string().url().optional(),

    // 是否为草稿，默认不是草稿
    draft: z.boolean().default(false),

    // 文章标签，可选
    tags: z.array(z.string()).default([]),
  }),
});

// 注册文章集合
export const collections = {
  articles,
};
