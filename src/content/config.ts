import { defineCollection, z } from 'astro:content';

/* ---------------- The Crux Daily (one India + world brief per day) ---------------- */
const image = z.object({
  src: z.string(), alt: z.string(), caption: z.string().optional(),
  credit: z.string(), license: z.string(), licenseUrl: z.string().optional(), sourceUrl: z.string().optional(),
});
const source = z.object({ outlet: z.string(), title: z.string(), url: z.string() });
const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60).optional(), // shorter <title> for search when the headline runs past 60 characters
    dek: z.string(),
    pubDate: z.coerce.date(),
    issue: z.number(),
    author: z.string().default('The Crux Desk'),
    hero: image,
    crux: z.array(z.string()).min(3),
    tags: z.array(z.string()).default([]),
    sources: z.array(source).min(3),
    draft: z.boolean().default(false),
  }),
});

/* ---------------- The Crux Lifestyle (daily trending-topic reads) ---------------- */
const lifestyle = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60).optional(), // shorter <title> for search when the headline runs past 60 characters
    dek: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    author: z.string().default('The Crux Lifestyle'),
    hero: image,
    takeaways: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles, lifestyle };
