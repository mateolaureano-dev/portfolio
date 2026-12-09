import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const accents = ['electric', 'sky', 'cyan', 'ice', 'periwinkle', 'cobalt'] as const;

const projects = defineCollection({
  // ids look like "es/octabero" and "en/octabero"
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
    title: z.string(),
    summary: z.string().max(140),
    client: z.string(),
    role: z.string(),
    year: z.string(),
    stack: z.array(z.string()).min(1),
    url: z.url().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
    accent: z.enum(accents),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    cover: image().optional(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { projects };
