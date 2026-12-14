import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { articleCategoryBySlug } from './config/article-taxonomy';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    categorySlug: z.string(),
    slug: z.string(),
    focusKeyword: z.string(),
    seoTitle: z.string().optional(),
    image: z.string().optional(),
    relatedPillar: z.string().optional(),
    canonicalURL: z.string().url().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }).superRefine((data, ctx) => {
    const category = articleCategoryBySlug[data.categorySlug as keyof typeof articleCategoryBySlug];
    if (!category) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['categorySlug'], message: `Unknown article category slug: ${data.categorySlug}. Use one of the fixed category slugs in src/config/article-taxonomy.ts.` });
      return;
    }
    if (data.category !== category.name) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['category'], message: `Category name must be exactly "${category.name}" for categorySlug "${data.categorySlug}".` });
    }
  }),
});

export const collections = { articles };
